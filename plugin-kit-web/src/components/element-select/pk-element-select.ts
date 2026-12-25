import { html, type ComplexAttributeConverter, type PropertyValues } from 'lit';
import { customElement, property } from '../../decorators.js';

import { PkElement } from '../../base/pk-element.js';
import { translatePluginKit } from '../../utils/translate.js';
import { requireCraftCp, type Native } from './craft.js';
import { createElementSelectInput, nameChipType, renderElementChips } from './element-select-input.js';
import { adoptElementSelectStyles } from './element-select.styles.js';
import { elementSelectLabels } from './labels.js';
import type { PkElementSelectItem, PkElementSelectType } from './types.js';

export type { PkElementSelectItem, PkElementSelectType };

/** JSON array for Craft/Twig markup. Property assignment is preferred in JavaScript. */
const jsonListConverter: ComplexAttributeConverter<unknown[]> = {
    fromAttribute(value) {
        try {
            const parsed = JSON.parse(value || '[]');

            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    },
};

/** Frameworks pass a new but equal object on every render, which mustn't rebuild the control under someone. */
const hasChanged = (value: unknown, previous: unknown): boolean => JSON.stringify(value) !== JSON.stringify(previous);

function sameItems(a: PkElementSelectItem[], b: PkElementSelectItem[]): boolean {
    return a.length === b.length && a.every(({ id }, index) => Number(id) === Number(b[index].id));
}

/**
 * Craft's element select, for elements of one or several types. The chosen elements are Craft's own chips, with
 * their edit, replace and remove actions, and the button opens Craft's element selector with a menu for switching
 * type.
 *
 * It needs Craft's control panel scripts, and renders into the page rather than a shadow root so that Craft's
 * styles reach it.
 *
 * @fires pk-change - The chosen elements changed. `{ value: PkElementSelectItem[] }`
 */
@customElement('pk-element-select')
export class PkElementSelect extends PkElement {
    /** The element types to pick from, in menu order. As an attribute, a JSON array. */
    @property({ attribute: 'element-types', converter: jsonListConverter, hasChanged })
    elementTypes: PkElementSelectType[] = [];

    /** The chosen elements, in order. As an attribute, a JSON array. */
    @property({ converter: jsonListConverter })
    value: PkElementSelectItem[] = [];

    /** Submits the chosen element IDs with the surrounding form, as `name[]`. */
    @property()
    name = '';

    /** The most elements that can be chosen. */
    @property({ type: Number })
    limit: number | null = null;

    /** The button's text. Craft's “Choose” is used without one. */
    @property({ attribute: 'selection-label' })
    selectionLabel = '';

    /** Let the chosen elements be dragged into order. */
    @property({ type: Boolean })
    sortable = false;

    /** Show the chosen elements without letting them be changed. */
    @property({ type: Boolean, reflect: true })
    disabled = false;

    /** Elements that can't be picked, besides the ones already chosen. */
    @property({ attribute: 'disabled-element-ids', converter: jsonListConverter, hasChanged })
    disabledElementIds: number[] = [];

    /** Remembers the last element type and source in the browser, under this name. */
    @property({ attribute: 'storage-key' })
    storageKey = '';

    /** Further settings for Craft's element selector modal. */
    @property({ attribute: false, hasChanged })
    modalSettings: Record<string, unknown> = {};

    private input: Native = null;

    /** The value on screen, or being loaded onto it. */
    private shown: PkElementSelectItem[] | null = null;

    /** Chosen elements Craft has no chip for. They stay in the value, so that showing it can't lose them. */
    private missing: PkElementSelectItem[] = [];

    private loads = 0;

    override createRenderRoot(): HTMLElement {
        return this;
    }

    override connectedCallback(): void {
        super.connectedCallback();
        adoptElementSelectStyles();

        if (this.hasUpdated) {
            void this.show();
        }
    }

    override disconnectedCallback(): void {
        super.disconnectedCallback();
        this.clear();
    }

    protected override updated(changed: PropertyValues<this>): void {
        const isRebuilt = [...changed.keys()].some((key) => key !== 'value' && key !== 'disabledElementIds');

        if (isRebuilt || !this.shown || !sameItems(this.value, this.shown)) {
            void this.show();
        } else if (changed.has('disabledElementIds') && this.input) {
            this.input.settings.disabledElementIds = this.disabledElementIds;
            this.input.updateDisabledElementsInModal();
        }
    }

    override focus(): void {
        this.querySelector<HTMLElement>('.btn.add:not(.hidden), .action-btn')?.focus();
    }

    override render() {
        return html`<div class="pk-element-select__content"></div>`;
    }

    private get content(): HTMLElement {
        return this.querySelector<HTMLElement>('.pk-element-select__content')!;
    }

    private async show(): Promise<void> {
        const { Craft, $ } = requireCraftCp();
        const items = this.value;
        const load = ++this.loads;
        this.shown = items;

        if (items.length && !this.content.childElementCount) {
            this.content.append($('<div class="spinner"/>')[0]);
        }

        let rendered;

        try {
            rendered = await renderElementChips(items);
        } catch {
            if (load === this.loads) {
                this.clear();
                this.shown = items;
                this.content.append($('<p/>', { class: 'error', text: translatePluginKit(elementSelectLabels.loadError) })[0]);
            }

            return;
        }

        // Something newer is being shown, or the control has left the page.
        if (load !== this.loads) {
            return;
        }

        const { chips, activate } = rendered;
        const ids = new Set(chips.map(($chip) => Number($chip.data('id'))));

        this.clear();
        this.shown = items;
        this.missing = items.filter(({ id }) => !ids.has(Number(id)));

        const $list = $('<ul/>', { class: 'elements chips chips-small' });
        const $container = $('<div/>', { class: 'elementselect' }).append($list).appendTo(this.content);

        if (this.disabled) {
            for (const $chip of chips) {
                const $item = $('<li/>').append($chip).appendTo($list);

                if (this.elementTypes.length > 1) {
                    nameChipType($item, Craft);
                }
            }
        } else {
            this.createInput($container, chips, Craft, $);
        }

        Craft.cp.elementThumbLoader.load($list);
        await activate();
    }

    private createInput($container: Native, chips: Native[], Craft: Native, $: Native): void {
        const label = this.selectionLabel || Craft.t('app', 'Choose');

        if (this.name) {
            // Without this, a form couldn't tell that every element has been removed.
            $('<input/>', { type: 'hidden', name: this.name, value: '' }).prependTo($container);
        }

        $('<div class="flex"/>')
            .append($('<button/>', { type: 'button', class: 'btn add icon dashed wrap', text: label }))
            .append('<div class="spinner hidden"/>')
            .appendTo($container);

        this.input = createElementSelectInput({
            container: $container,
            name: this.name,
            elementTypes: this.elementTypes,
            elementType: this.elementTypes[0]?.type,
            limit: this.limit,
            sortable: this.sortable,
            disabledElementIds: this.disabledElementIds,
            modalStorageKey: this.storageKey || null,
            modalSettings: { modalTitle: label, ...this.modalSettings },
            onValueChange: () => this.handleInputChange(),
        });
        this.input.showChips(chips);
    }

    private handleInputChange(): void {
        const value = [...this.input.getValue(), ...this.missing];

        if (sameItems(value, this.value)) {
            return;
        }

        this.shown = value;
        this.value = value;
        this.dispatchEvent(new CustomEvent('pk-change', { detail: { value }, bubbles: true, composed: true }));
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    private clear(): void {
        this.loads += 1;
        this.shown = null;
        this.missing = [];

        if (this.hasUpdated && this.content.childElementCount) {
            const { $ } = requireCraftCp();

            // Craft moves the chips' menus to the end of the page.
            $(this.content).find('.action-btn').each((_: number, button: HTMLElement) => {
                const menu = $(button).data('disclosureMenu');

                menu?.$container.remove();
                menu?.destroy();
            });
            this.input?.destroy();
            this.content.replaceChildren();
        }

        this.input = null;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-element-select': PkElementSelect;
    }
}
