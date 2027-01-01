import { PropType } from 'vue';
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
/**
 * Turn an editor that isn't made with Vue into a Craft field control.
 *
 * Craft sends each save's own version of the value back while someone may still be typing. Replacing it then would
 * undo or interrupt them, so it waits until they've left the editor, and is forgotten if they make another change.
 */
export declare const defineEditorControl: <Value, Props extends object>(mount: (element: HTMLElement, context: EditorContext<Value, Props>) => Promise<Editor<Value>>) => import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    control: {
        type: PropType<ControlPayload>;
        required: true;
    };
    value: {
        type: PropType<Value>;
        default: null;
    };
    label: {
        type: PropType<string | null>;
        default: null;
    };
    editable: {
        type: BooleanConstructor;
        default: boolean;
    };
    invalid: {
        type: BooleanConstructor;
        default: boolean;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, "update:value"[], "update:value", import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    control: {
        type: PropType<ControlPayload>;
        required: true;
    };
    value: {
        type: PropType<Value>;
        default: null;
    };
    label: {
        type: PropType<string | null>;
        default: null;
    };
    editable: {
        type: BooleanConstructor;
        default: boolean;
    };
    invalid: {
        type: BooleanConstructor;
        default: boolean;
    };
    required: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{
    "onUpdate:value"?: ((...args: any[]) => any) | undefined;
}>, {
    label: string | null;
    value: unknown extends Value ? keyof Value extends never ? import('@vue/shared').IfAny<Value, Value, null> : Value : Value;
    invalid: boolean;
    required: boolean;
    editable: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export {};
//# sourceMappingURL=editor-control.d.ts.map