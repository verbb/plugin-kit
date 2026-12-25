import { requireCraftCp, type Native } from './craft.js';
import { createElementSelectorModal } from './element-selector-modal.js';
import type { PkElementSelectItem } from './types.js';

const classes = new WeakMap<object, Native>();

type RenderedChips = {
    /** In the order asked for. Elements that no longer exist are left out. */
    chips: Native[];
    /** Set up the chips' action menus, once they're in the document. */
    activate: () => Promise<void>;
};

/** Have Craft render chips for elements of any type. */
export async function renderElementChips(items: PkElementSelectItem[]): Promise<RenderedChips> {
    if (!items.length) {
        return { chips: [], activate: async() => {} };
    }

    const { Craft, $ } = requireCraftCp();

    // Craft renders one element type and site at a time, but takes any number of those in a request.
    const groups = new Map<string, { type: string; siteId: number | null; id: number[]; instances: object[] }>();

    for (const { type, id, siteId = null } of items) {
        const key = `${type}:${siteId}`;
        const group = groups.get(key) ?? {
            type,
            siteId,
            id: [],
            instances: [{ context: 'field', ui: 'chip', size: 'small', showActionMenu: true }],
        };

        group.id.push(id);
        groups.set(key, group);
    }

    const { data } = await Craft.sendActionRequest('POST', 'app/render-elements', {
        data: { elements: [...groups.values()] },
    });

    return {
        chips: items.filter(({ id }) => data.elements[id]).map(({ id }) => $(data.elements[id][0])),
        async activate() {
            await Craft.appendHeadHtml(data.headHtml);
            await Craft.appendBodyHtml(data.bodyHtml);
        },
    };
}

/**
 * Name the element type of the chip in a list item. The name is a style on the list item, because Craft replaces
 * what's in the chip after an edit.
 */
export function nameChipType($item: Native, Craft: Native): void {
    const name = Craft.elementTypeNames?.[$item.children('.element').data('type')]?.[0];

    if (name) {
        $item[0].style.setProperty('--pk-element-type', JSON.stringify(name));
    }
}

/**
 * Craft's element select input, for elements of several types. Adding, replacing, editing, sorting and removing are
 * Craft's own, with each element's type read from its chip in place of the one type Craft expects.
 */
function createInputClass(Craft: Native, $: Native): Native {
    return Craft.BaseElementSelectInput.extend({
        /** Holds back change reports, starting with the ones Craft makes while it's being set up. */
        updating: true,

        getContainer() {
            return this.settings.container;
        },

        /** Show chips that are already chosen. */
        showChips(chips: Native[]) {
            for (const $chip of chips) {
                const $element = this.createNewElement(Craft.getElementInfo($chip));

                this.appendElement($element);
                this.addElements($element);
            }

            this.updating = false;
        },

        createModal() {
            return createElementSelectorModal(this.settings.elementTypes, this.getModalSettings());
        },

        createElementEditor($element: Native, settings: object) {
            return Craft.createElementEditor($element.data('type'), $element, {
                elementSelectInput: this,
                prevalidate: this.settings.prevalidate,
                ...settings,
            });
        },

        async onModalSelect(elements: Native[]) {
            const replacing = this._$replaceElement;
            const slots = this.settings.limit ? this.settings.limit - this.$elements.length + (replacing ? 1 : 0) : elements.length;
            const added = elements.slice(0, slots);

            this.modal?.disable();
            this.modal?.disableCancelBtn();
            this.modal?.disableSelectBtn();
            this.modal?.showFooterSpinner();
            this.elementEditor?.pause();

            // Report the change once, rather than for every element.
            this.updating = true;

            try {
                const { chips, activate } = await renderElementChips(
                    added.map(({ id, siteId, elementType }) => ({ id, siteId, type: elementType ?? this.settings.elementType })),
                );

                if (replacing) {
                    this.removeElement(replacing);
                    this._$replaceElement = null;
                }

                await this.selectElements(chips.map(($element) => {
                    const info = Craft.getElementInfo($element);
                    const $row = added.find(({ id }) => id === info.id)?.$element;

                    return { ...info, $modalElement: $row?.is(':visible') ? $row : null };
                }));
                await activate();
                this.modal?.clearPicks?.();
                this.updateDisabledElementsInModal();
                this.modal?.enable();
                this.modal?.hide();
            } catch (error) {
                this.modal?.enable();
                Craft.cp.displayError((error as Native)?.response?.data?.message);
            } finally {
                this.updating = false;
                this.modal?.enableCancelBtn();
                this.modal?.enableSelectBtn();
                this.modal?.hideFooterSpinner();
                this.elementEditor?.resume();
                this.settings.onValueChange();
            }
        },

        createNewElement(elementInfo: Native) {
            const $element = this.base(elementInfo);

            if (!this.settings.name) {
                $element.children('input[type="hidden"]').remove();
            }

            return $element;
        },

        appendElement($element: Native) {
            this.base($element);

            if (this.settings.elementTypes.length > 1) {
                nameChipType($element.parent(), Craft);
            }
        },

        updateDisabledElementsInModal() {
            if (this.modal?.setDisabledElementIds) {
                this.modal.setDisabledElementIds(this.getDisabledElementIds());
            } else {
                this.base();
            }
        },

        onSortChange() {
            this.base();
            this._changed();
        },

        onRemoveElements() {
            this.base();
            this.updateDisabledElementsInModal();
            this._changed();
        },

        _changed() {
            if (!this.updating) {
                this.settings.onValueChange();
            }
        },

        getValue(): PkElementSelectItem[] {
            return this.$elements.toArray().map((element: HTMLElement) => {
                const $element = $(element);

                return { id: Number($element.data('id')), type: $element.data('type'), siteId: $element.data('site-id') ?? null };
            });
        },

        destroy() {
            this.modal?.destroy();
            this.elementSort?.destroy();
            this.elementSelect?.destroy();
            this.base();
        },
    });
}

/** Set up Craft's element select on a container that has its markup. */
export function createElementSelectInput(settings: Record<string, unknown>): Native {
    const { Craft, $ } = requireCraftCp();

    if (!classes.has(Craft)) {
        classes.set(Craft, createInputClass(Craft, $));
    }

    return new (classes.get(Craft))(settings);
}
