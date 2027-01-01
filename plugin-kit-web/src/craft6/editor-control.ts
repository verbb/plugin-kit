import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue';

export interface EditorContext<Value, Props> {
    /** The value as the server sent it. */
    value: Value;
    props: Props;
    label: string;
    editable: boolean;
    /** Tell Craft about an edit. Use `typing` for text, so Craft waits for a pause before it saves. */
    change: (value: Value, kind?: 'typing' | 'discrete') => void;
}

export interface Editor<Value> {
    /** Show a value that came from somewhere else, such as a save, another tab or “Paste value”. */
    setValue: (value: Value) => void;
    setEditable: (editable: boolean) => void;
    /** Whether replacing the value now would interrupt someone, other than by having the focus inside the editor. */
    isBusy?: () => boolean;
    /** The editor's element was moved, such as when a Matrix block is dragged. */
    moved?: () => void;
    destroy: () => void;
}

interface ControlPayload {
    path: string[];
    mode: 'editable' | 'readOnly' | 'disabled';
    props: Record<string, unknown>;
}

/** The name a form would post for a path, such as `fields[specs]`. */
const inputName = ([first, ...rest]: string[]): string => `${first}${rest.map((segment) => `[${segment}]`).join('')}`;

const HOST_TAG = 'pk-editor-control';
const MOVED_EVENT = 'pk-editor-control-moved';

/** Vue doesn't say when it moves an element, and only an element of its own is told. */
class ControlHost extends HTMLElement {
    private wasConnected = false;

    connectedCallback(): void {
        if (this.wasConnected) {
            this.dispatchEvent(new CustomEvent(MOVED_EVENT));
        }
        this.wasConnected = true;
    }
}

/**
 * Turn an editor that isn't made with Vue into a Craft field control.
 *
 * Craft sends each save's own version of the value back while someone may still be typing. Replacing it then would
 * undo or interrupt them, so it waits until they've left the editor, and is forgotten if they make another change.
 */
export const defineEditorControl = <Value, Props extends object>(
    mount: (element: HTMLElement, context: EditorContext<Value, Props>) => Promise<Editor<Value>>,
) => defineComponent({
    props: {
        control: { type: Object as PropType<ControlPayload>, required: true },
        value: { type: null as unknown as PropType<Value>, default: null },
        label: { type: String as PropType<string | null>, default: null },
        editable: { type: Boolean, default: true },
        invalid: { type: Boolean, default: false },
        required: { type: Boolean, default: false },
    },
    emits: ['update:value'],
    setup(props, { emit }) {
        if (!customElements.get(HOST_TAG)) {
            customElements.define(HOST_TAG, ControlHost);
        }

        const host = ref<HTMLElement | null>(null);
        const error = ref('');
        const isEditable = (): boolean => props.editable && props.control.mode === 'editable';
        let editor: Editor<Value> | null = null;
        let unmounted = false;
        /** The last value this control sent or showed, so it can ignore its own edits coming back. */
        let current = props.value as Value;
        let waiting = false;

        const isBusy = (): boolean => Boolean(host.value?.contains(document.activeElement) || editor?.isBusy?.());
        const show = (): void => {
            if (!editor || props.value === current) {
                waiting = false;
                return;
            }

            waiting = isBusy();

            if (!waiting) {
                current = props.value as Value;
                editor.setValue(current);
            }
        };
        // The next element has the focus only after this event
        const showIfWaiting = (): void => {
            if (waiting) {
                setTimeout(show);
            }
        };

        onMounted(async () => {
            const element = document.createElement('div');
            host.value!.append(element);
            host.value!.addEventListener(MOVED_EVENT, () => editor?.moved?.());

            try {
                const mounted = await mount(element, {
                    value: props.value as Value,
                    props: props.control.props as Props,
                    label: props.label ?? '',
                    editable: isEditable(),
                    change: (value, kind = 'typing') => {
                        current = value;
                        waiting = false;
                        emit('update:value', value, kind);
                    },
                });

                if (unmounted) {
                    mounted.destroy();
                    return;
                }

                editor = mounted;
                editor.setEditable(isEditable());
                show();
                // A dialog can close without the focus having been in the editor
                document.addEventListener('focusin', showIfWaiting);
            } catch (exception) {
                console.error(exception);
                error.value = exception instanceof Error ? exception.message : String(exception);
            }
        });

        watch(() => props.value, show);
        watch(isEditable, (editable) => editor?.setEditable(editable));

        onBeforeUnmount(() => {
            unmounted = true;
            document.removeEventListener('focusin', showIfWaiting);
            editor?.destroy();
            editor = null;
        });

        return () => h('div', { role: 'group', 'aria-label': props.label ?? undefined, 'aria-invalid': props.invalid || undefined }, [
            // Craft reads the value itself on its own pages. This is for a field shown inside another plugin's HTML form
            h('input', {
                type: 'hidden',
                name: inputName(props.control.path),
                value: typeof props.value === 'string' ? props.value : JSON.stringify(props.value ?? ''),
                disabled: !isEditable(),
            }),
            h(HOST_TAG, { ref: host, onFocusout: showIfWaiting, style: 'display: block' }),
            error.value ? h('p', { class: 'error' }, error.value) : null,
        ]);
    },
});
