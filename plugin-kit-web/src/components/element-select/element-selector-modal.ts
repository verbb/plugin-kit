import { translatePluginKit } from '../../utils/translate.js';
import { requireCraftCp, type Native } from './craft.js';
import { elementSelectLabels } from './labels.js';
import { adoptElementSelectStyles } from './element-select.styles.js';
import type { PkElementSelectType } from './types.js';

/**
 * Settings for the picker. These and any other setting of `Craft.BaseElementSelectorModal` are passed on to Craft.
 * `sources`, `criteria` and `condition` belong to each element type instead.
 */
export type ElementSelectorSettings = {
    multiSelect?: boolean;
    /** Remembers the last element type, and each type's last source, in the browser. */
    storageKey?: string | null;
    disabledElementIds?: number[];
    /** Craft's element info for each pick, with its `elementType` added. */
    onSelect?: (elements: Native[]) => void;
    [setting: string]: unknown;
};

const classes = new WeakMap<object, Native>();

/** Craft's name for an element type, such as “Entries”. */
export function elementTypeLabel({ type, label }: PkElementSelectType, Craft: Native): string {
    return label || Craft.elementTypeNames?.[type]?.[1] || type.split('\\').pop() || type;
}

/**
 * Craft's element selector modal, for several element types.
 *
 * Craft's modal holds one element index. This one holds a pane per type, each with the index Craft would have used
 * for that type alone, so its sources, custom sources, columns, filters, sites and buttons are Craft's own. A pane is
 * the modal with its own body, buttons and index laid over it (`Object.create`), which lets Craft's code build and
 * resize each one without knowing about the others. Only the current pane is in the document, because Craft's index
 * markup reuses IDs.
 *
 * Craft forgets what's selected when the source, search or filter changes. Here the picks are kept on the modal and
 * matched to whichever rows are showing, so they last while someone moves between sources and types.
 */
function createModalClass(Craft: Native, Garnish: Native, $: Native): Native {
    return Craft.BaseElementSelectorModal.extend({
        /** The modal itself, for a pane. */
        root: null,
        elementTypes: null,
        panes: null,
        pane: null,
        picks: null,
        disabledIds: null,
        $typeMenu: null,
        $typeSelect: null,
        $picks: null,

        init(elementTypes: PkElementSelectType[], settings: ElementSelectorSettings) {
            adoptElementSelectStyles();

            this.root = this;
            this.elementTypes = elementTypes;
            this.panes = new Map();
            this.picks = new Map();
            this.disabledIds = new Set((settings.disabledElementIds ?? []).map(Number));

            this.base(elementTypes[0].type, settings);

            this.$container.addClass('pk-element-selector');
            this.$picks = $('<ul/>', {
                class: 'pk-element-selector__picks hidden',
                'aria-label': translatePluginKit(elementSelectLabels.selected),
            }).insertBefore(this.$primaryButtons);

            this._createTypeSelect();
            this._addPlaceholder(this.$body);
        },

        _createTypeSelect() {
            const options = this.elementTypes.map((elementType: PkElementSelectType) => ({
                label: elementTypeLabel(elementType, Craft),
                value: elementType.type,
            }));
            const $field = Craft.ui.createSelect({ class: 'fullwidth', options, value: this._initialType() });

            this.$typeSelect = $field.find('select').attr('aria-label', translatePluginKit(elementSelectLabels.elementType));
            this.addListener(this.$typeSelect, 'change', () => this.showType(this.$typeSelect.val()));

            // This is laid over the top of the sidebar rather than put inside it, so it stays where it is, and keeps
            // focus, while the sidebar below it is swapped for another type's.
            this.$typeMenu = $('<div/>', { class: 'pk-element-selector__type' })
                .append($field)
                .insertAfter(this.$container.children().first());
        },

        _typeStorageKey(): string | null {
            return this.settings.storageKey ? `${this.settings.storageKey}.elementType` : null;
        },

        _initialType(): string {
            const key = this._typeStorageKey();
            const stored = key ? Craft.getLocalStorage(key) : null;
            const known = this.elementTypes.some(({ type }: PkElementSelectType) => type === stored);

            return known ? stored : this.elementTypes[0].type;
        },

        /** Craft calls this once the modal has faded in, and it's also what builds a pane's index. */
        _createElementIndex() {
            if (this.root !== this) {
                this.base();
            } else if (this.pane) {
                // Its index hasn't loaded, so try again as Craft does.
                this.pane._createElementIndex();
            } else {
                this.showType(this.$typeSelect.val());
            }
        },

        showType(type: string) {
            const last = this.pane;

            if (last?.elementType === type) {
                return;
            }

            if (last) {
                this._readPicks(last);
                last.closeSidebar();
                last.scrollTop = last.$main?.scrollTop() ?? 0;
                last.$body.detach();
                last.$secondaryButtons.detach();
            }

            const isNew = !this.panes.has(type);
            const pane = isNew ? this._createPane(type) : this.panes.get(type);

            this.pane = pane;
            this.elementIndex = pane.elementIndex;
            this.$container.toggleClass('pk-element-selector--bar', this._typeMenuIsBar());
            this.$typeSelect.val(type);
            pane.$body.insertAfter(this.$typeMenu);
            pane.$secondaryButtons.prependTo(this.$footer);

            const key = this._typeStorageKey();

            if (key) {
                Craft.setLocalStorage(key, type);
            }

            if (isNew) {
                pane._createElementIndex();
            } else if (pane.elementIndex) {
                this._showPicks(pane);
                pane.updateSidebarView();
                pane.elementIndex.handleResize();
                pane.$main.scrollTop(pane.scrollTop);
            }

            this.updateModalBottomPadding();
            this.updateSelectBtnState();
        },

        /** Keep a sidebar under the menu until Craft replaces the body's content with the index. */
        _addPlaceholder($body: Native) {
            if (!this._typeMenuIsBar()) {
                $body.addClass('has-sidebar')
                    .prepend('<div class="content has-sidebar"><div class="sidebar"></div><div class="main"></div></div>');
            }
        },

        _createPane(type: string) {
            const elementType = this.elementTypes.find((item: PkElementSelectType) => item.type === type);
            const { storageKey } = this.settings;
            const isFirst = !this.panes.size;
            const pane = Object.create(this);
            const $body = isFirst ? this.$body : $('<div/>', { class: 'body' }).append($('<div/>', { class: 'spinner big' }));

            if (!isFirst) {
                this._addPlaceholder($body);
            }

            Object.assign(pane, {
                elementType: type,
                elementIndex: null,
                readyIndex: null,
                /** IDs of the rows whose selection matches the picks. */
                matched: new Set(),
                $body,
                $secondaryButtons: isFirst ? this.$secondaryButtons : $('<div class="buttons left secondary-buttons"/>'),
                settings: {
                    ...this.settings,
                    sources: elementType.sources ?? null,
                    criteria: elementType.criteria ?? null,
                    condition: elementType.condition ?? null,
                    storageKey: storageKey ? `${storageKey}.${type}` : null,
                    disabledElementIds: [...this.disabledIds],
                },
            });
            this.panes.set(type, pane);

            return pane;
        },

        _initPane(pane: Native) {
            const index = pane.elementIndex;

            // Craft hides the sidebar of a type with one source, which would leave the menu above an empty column.
            if (!pane.supportSidebarToggleView && !this.settings.hideSidebar) {
                pane.supportSidebarToggleView = true;
                pane.$sidebar.removeClass('hidden');
                pane.$body.addClass('has-sidebar');
                pane.$content.addClass('has-sidebar');
                pane.updateSidebarView();
            }

            index.on('beforeUpdateElements', () => pane.matched.clear());
            index.on('updateElements', () => {
                this._readPicks(pane);
                this._showPicks(pane);

                // More rows join the selector as someone scrolls, some time after Craft says they've been added.
                const { elementSelect } = index.view;
                const { addItems } = elementSelect;

                elementSelect.addItems = (items: Native) => {
                    addItems.call(elementSelect, items);
                    this._showPicks(pane);
                };
            });

            // The chosen elements can change while the index loads.
            for (const id of this.disabledIds) {
                index.rememberDisabledElementId(id);
            }

            if (this.pane === pane) {
                this.elementIndex = index;

                // Craft's index puts focus in its search box, which would take it from someone moving through the types.
                if (pane.focusTypeSelect) {
                    this.$typeSelect.trigger('focus');
                }
            }
        },

        getElementIndexParams() {
            // Craft calls this just before it loads a pane. The menu also has focus when the modal has just opened, but
            // nobody has used it by then.
            this.focusTypeSelect = this.panes.size > 1 && this.root.$typeSelect.is(':focus');

            return this.base();
        },

        /** The rows that can be selected, by element ID. */
        _rows(pane: Native): Map<number, Native> {
            const rows = new Map<number, Native>();
            const select = pane.elementIndex?.view?.elementSelect;

            select?.$items.each((_: number, row: HTMLElement) => {
                rows.set(Number($(row).data('id')), $(row));
            });

            return rows;
        },

        /** Bring the picks up to date with the rows someone has selected or deselected. */
        _readPicks(pane: Native) {
            const { picks } = this.root;
            const select = pane.elementIndex?.view?.elementSelect;

            if (!select) {
                return;
            }

            for (const [id, $row] of this._rows(pane)) {
                if (select.isSelected($row)) {
                    if (!picks.has(id)) {
                        if (!this.settings.multiSelect) {
                            picks.clear();
                        }

                        picks.set(id, { ...Craft.getElementInfo($row), elementType: pane.elementType });
                    }

                    pane.matched.add(id);
                } else if (pane.matched.has(id)) {
                    // A row that hasn't been matched yet has only just appeared, so it isn't one someone deselected.
                    picks.delete(id);
                }
            }
        },

        /** Select the rows that were already picked. */
        _showPicks(pane: Native) {
            const select = pane.elementIndex?.view?.elementSelect;

            for (const [id, $row] of this._rows(pane)) {
                const picked = this.root.picks.has(id);

                if (picked && !select.isSelected($row)) {
                    select.selectItem($row);
                } else if (!picked && select.isSelected($row)) {
                    select.deselectItem($row);
                }

                pane.matched.add(id);
            }

            this.root._drawPicks();
        },

        _drawPicks() {
            this.updateSelectBtnState();

            if (!this.$typeSelect) {
                return;
            }

            const counts = new Map<string, number>();

            for (const { elementType } of this.picks.values()) {
                counts.set(elementType, (counts.get(elementType) ?? 0) + 1);
            }

            this.$typeSelect.children().each((index: number, option: HTMLOptionElement) => {
                const count = this.settings.multiSelect ? counts.get(option.value) : 0;
                const label = elementTypeLabel(this.elementTypes[index], Craft);

                option.textContent = count ? `${label} (${count})` : label;
            });

            const items = this.settings.multiSelect ? [...this.picks.values()] : [];

            this.$picks.empty().toggleClass('hidden', !items.length);

            for (const { id, label } of items) {
                const $remove = $('<button/>', {
                    type: 'button',
                    class: 'pk-element-selector__remove',
                    'data-icon': 'remove',
                    'aria-label': Craft.t('app', 'Remove {label}', { label }),
                });

                $('<li/>', { class: 'pk-element-selector__pick' })
                    .append($('<span/>', { text: label, title: label }), $remove)
                    .appendTo(this.$picks);
                $remove.on('click', () => this._removePick(id));
            }

            this.updateModalBottomPadding();
        },

        _removePick(id: number) {
            const at = [...this.picks.keys()].indexOf(id);

            this.picks.delete(id);
            this._showPicks(this.pane);

            const $buttons = this.$picks.find('button');
            const $next = $buttons.eq(Math.min(at, $buttons.length - 1));

            ($next.length ? $next : this.$typeSelect).trigger('focus');
        },

        onSelectionChange() {
            this.root._readPicks(this);
            this.root._drawPicks();
        },

        updateSelectBtnState() {
            // The last thing Craft does once it has built a pane's index.
            if (this.root !== this && this.elementIndex !== this.readyIndex) {
                this.readyIndex = this.elementIndex;
                this.root._initPane(this);
            }

            this.base();
        },

        hasSelection() {
            return this.root.picks.size > 0;
        },

        selectElements() {
            const { root } = this;

            // Only a pane's own rows get here by double-click, and Craft ignores one on a row that can't be selected.
            if (this !== root && !this.elementIndex.getSelectedElements().length) {
                return;
            }

            root.elementIndex?.view?.elementSelect?.clearMouseUpTimeout();
            root._readPicks(root.pane);

            if (!root.picks.size) {
                return;
            }

            root.onSelect([...root.picks.values()]);

            if (root.settings.hideOnSelect) {
                root.hide();
            }
        },

        clearPicks() {
            this.picks.clear();
            this.panes.forEach((pane: Native) => this._showPicks(pane));
        },

        /** Set which elements can't be picked, such as the ones that already are. */
        setDisabledElementIds(ids: number[]) {
            const next = new Set(ids.map(Number));
            const added = [...next].filter((id) => !this.disabledIds.has(id));
            const removed = [...this.disabledIds].filter((id) => !next.has(id));

            this.disabledIds = next;
            added.forEach((id) => this.picks.delete(id));

            for (const { elementIndex } of this.panes.values()) {
                if (elementIndex?.view) {
                    elementIndex.enableElementsById(
                        removed.filter((id) => elementIndex.settings.disabledElementIds.includes(id)),
                    );
                    elementIndex.disableElementsById(added);
                } else if (elementIndex) {
                    removed.forEach((id) => elementIndex.forgetDisabledElementId(id));
                    added.forEach((id) => elementIndex.rememberDisabledElementId(id));
                }
            }

            this._drawPicks();
        },

        /** Whether the menu is a bar across the top, for when Craft puts the sidebar behind a button. */
        _typeMenuIsBar(): boolean {
            return this.settings.hideSidebar || this.sidebarShouldBeHidden();
        },

        updateSidebarView() {
            if (this.root !== this) {
                this.base();
            } else {
                this.$container.toggleClass('pk-element-selector--bar', this._typeMenuIsBar());
                this.pane?.updateSidebarView();
            }
        },

        closeSidebar() {
            if (this.root !== this) {
                this.base();
            } else {
                this.pane?.closeSidebar();
            }
        },

        destroy() {
            for (const { elementIndex, $body, $secondaryButtons } of this.panes.values()) {
                elementIndex?.destroy();
                $body.remove();
                $secondaryButtons.remove();
            }

            this.base();
        },
    });
}

/**
 * Open Craft's element selector with a menu for switching between element types. Picks last while someone moves
 * between types, and are handed over together. With one type, this is Craft's own modal.
 *
 * Returns the modal, which stays in the page once hidden so it can be shown again. Call `destroy()` when it's no
 * longer needed.
 */
export function createElementSelectorModal(elementTypes: PkElementSelectType[], settings: ElementSelectorSettings = {}): Native {
    const { Craft, Garnish, $ } = requireCraftCp();

    if (!elementTypes.length) {
        throw new Error('An element selector needs at least one element type.');
    }

    if (elementTypes.length === 1) {
        const [{ type, sources = null, criteria = null, condition = null }] = elementTypes;

        return Craft.createElementSelectorModal(type, { ...settings, sources, criteria, condition });
    }

    if (!classes.has(Craft)) {
        classes.set(Craft, createModalClass(Craft, Garnish, $));
    }

    return new (classes.get(Craft))(elementTypes, settings);
}
