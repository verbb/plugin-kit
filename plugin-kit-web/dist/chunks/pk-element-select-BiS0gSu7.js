import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { t as property } from "./decorators-BkErmuYK.js";
import { n as translatePluginKit } from "./translate-DrB3jtbL.js";
import { html } from "lit";
//#region src/components/element-select/craft.ts
/** Craft's control panel scripts, or null on a page that doesn't have them. */
function getCraftCp() {
	const { Craft, Garnish, jQuery } = window;
	return Craft?.BaseElementSelectorModal && Garnish && jQuery ? {
		Craft,
		Garnish,
		$: jQuery
	} : null;
}
/** Craft's control panel scripts, for code that only runs once they're known to be there. */
function requireCraftCp() {
	const cp = getCraftCp();
	if (!cp) throw new Error("Element selection needs Craft’s control panel scripts, which aren’t on this page.");
	return cp;
}
//#endregion
//#region src/components/element-select/labels.ts
/** Built-in strings, translated through Craft's `plugin-kit` category. */
var elementSelectLabels = {
	elementType: "Element type",
	selected: "Selected elements",
	loadError: "Unable to load the selected elements."
};
//#endregion
//#region src/components/element-select/element-select.styles.ts
/**
* Craft's element chips and selector modal live in the document and are styled by Craft, so the little that's added
* to them goes there too.
*/
var styles = `
pk-element-select { display: block; }
.pk-element-select__content li > .chip > .chip-content > .label::after { content: var(--pk-element-type, none); margin-inline-start: 6px; color: var(--medium-text-color, var(--gray-550)); font-size: 12px; font-weight: 400; }
.pk-element-selector > .pk-element-selector__type { position: absolute; z-index: 1; inset-block-start: 0; inset-inline-start: 1px; box-sizing: border-box; width: 14.125rem; height: 71px; padding: 24px 8px 12px; background: var(--gray-050); border-block-end: 1px solid var(--hairline-color, rgba(51, 64, 77, .1)); }
.pk-element-selector > .header + .pk-element-selector__type { inset-block-start: 48px; }
.pk-element-selector > .body .content > .sidebar { inset-block-start: 71px; height: calc(100% - 71px); padding-block-start: 12px; }
.pk-element-selector--bar > .pk-element-selector__type { position: relative; inset: auto !important; width: 100%; height: 51px; padding: 8px 24px; }
.pk-element-selector--bar > .pk-element-selector__type + .body { height: calc(100% - 51px); }
.pk-element-selector--bar > .body .content > .sidebar { inset-block-start: 0; height: 100%; }
.pk-element-selector > .footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.pk-element-selector > .footer::before, .pk-element-selector > .footer::after { display: none; }
.pk-element-selector > .footer > .buttons { flex: none; float: none; margin: 0; }
.pk-element-selector > .footer > .buttons:empty { display: none; }
.pk-element-selector > .footer > .right { margin-inline-start: auto; }
.pk-element-selector__picks { display: flex; flex: 1 1 200px; flex-wrap: wrap; gap: 4px; min-width: 0; max-height: 64px; margin: 0; overflow: auto; }
.pk-element-selector__picks.hidden { display: none; }
.pk-element-selector__pick { display: inline-flex; align-items: center; gap: 4px; box-sizing: border-box; max-width: 220px; height: 30px; padding-inline: 10px 4px; border: 1px solid var(--gray-200); border-radius: var(--medium-border-radius, 4px); background: var(--white, #fff); }
.pk-element-selector__pick > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pk-element-selector__remove { display: grid; flex: none; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 3px; background: none; cursor: pointer; }
.pk-element-selector__remove:hover { background: var(--gray-100); }
.pk-element-selector__remove::before { margin: 0 !important; font-size: 10px; }
`;
var styleId = "pk-element-select-styles";
function adoptElementSelectStyles() {
	if (document.getElementById(styleId)) return;
	const element = document.createElement("style");
	element.id = styleId;
	element.textContent = styles;
	document.head.append(element);
}
//#endregion
//#region src/components/element-select/element-selector-modal.ts
var classes$1 = /* @__PURE__ */ new WeakMap();
/** Craft's name for an element type, such as “Entries”. */
function elementTypeLabel({ type, label }, Craft) {
	return label || Craft.elementTypeNames?.[type]?.[1] || type.split("\\").pop() || type;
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
function createModalClass(Craft, Garnish, $) {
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
		init(elementTypes, settings) {
			adoptElementSelectStyles();
			this.root = this;
			this.elementTypes = elementTypes;
			this.panes = /* @__PURE__ */ new Map();
			this.picks = /* @__PURE__ */ new Map();
			this.disabledIds = new Set((settings.disabledElementIds ?? []).map(Number));
			this.base(elementTypes[0].type, settings);
			this.$container.addClass("pk-element-selector");
			this.$picks = $("<ul/>", {
				class: "pk-element-selector__picks hidden",
				"aria-label": translatePluginKit(elementSelectLabels.selected)
			}).insertBefore(this.$primaryButtons);
			this._createTypeSelect();
			this._addPlaceholder(this.$body);
		},
		_createTypeSelect() {
			const options = this.elementTypes.map((elementType) => ({
				label: elementTypeLabel(elementType, Craft),
				value: elementType.type
			}));
			const $field = Craft.ui.createSelect({
				class: "fullwidth",
				options,
				value: this._initialType()
			});
			this.$typeSelect = $field.find("select").attr("aria-label", translatePluginKit(elementSelectLabels.elementType));
			this.addListener(this.$typeSelect, "change", () => this.showType(this.$typeSelect.val()));
			this.$typeMenu = $("<div/>", { class: "pk-element-selector__type" }).append($field).insertAfter(this.$container.children().first());
		},
		_typeStorageKey() {
			return this.settings.storageKey ? `${this.settings.storageKey}.elementType` : null;
		},
		_initialType() {
			const key = this._typeStorageKey();
			const stored = key ? Craft.getLocalStorage(key) : null;
			return this.elementTypes.some(({ type }) => type === stored) ? stored : this.elementTypes[0].type;
		},
		/** Craft calls this once the modal has faded in, and it's also what builds a pane's index. */
		_createElementIndex() {
			if (this.root !== this) this.base();
			else if (this.pane) this.pane._createElementIndex();
			else this.showType(this.$typeSelect.val());
		},
		showType(type) {
			const last = this.pane;
			if (last?.elementType === type) return;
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
			this.$container.toggleClass("pk-element-selector--bar", this._typeMenuIsBar());
			this.$typeSelect.val(type);
			pane.$body.insertAfter(this.$typeMenu);
			pane.$secondaryButtons.prependTo(this.$footer);
			const key = this._typeStorageKey();
			if (key) Craft.setLocalStorage(key, type);
			if (isNew) pane._createElementIndex();
			else if (pane.elementIndex) {
				this._showPicks(pane);
				pane.updateSidebarView();
				pane.elementIndex.handleResize();
				pane.$main.scrollTop(pane.scrollTop);
			}
			this.updateModalBottomPadding();
			this.updateSelectBtnState();
		},
		/** Keep a sidebar under the menu until Craft replaces the body's content with the index. */
		_addPlaceholder($body) {
			if (!this._typeMenuIsBar()) $body.addClass("has-sidebar").prepend("<div class=\"content has-sidebar\"><div class=\"sidebar\"></div><div class=\"main\"></div></div>");
		},
		_createPane(type) {
			const elementType = this.elementTypes.find((item) => item.type === type);
			const { storageKey } = this.settings;
			const isFirst = !this.panes.size;
			const pane = Object.create(this);
			const $body = isFirst ? this.$body : $("<div/>", { class: "body" }).append($("<div/>", { class: "spinner big" }));
			if (!isFirst) this._addPlaceholder($body);
			Object.assign(pane, {
				elementType: type,
				elementIndex: null,
				readyIndex: null,
				/** IDs of the rows whose selection matches the picks. */
				matched: /* @__PURE__ */ new Set(),
				$body,
				$secondaryButtons: isFirst ? this.$secondaryButtons : $("<div class=\"buttons left secondary-buttons\"/>"),
				settings: {
					...this.settings,
					sources: elementType.sources ?? null,
					criteria: elementType.criteria ?? null,
					condition: elementType.condition ?? null,
					storageKey: storageKey ? `${storageKey}.${type}` : null,
					disabledElementIds: [...this.disabledIds]
				}
			});
			this.panes.set(type, pane);
			return pane;
		},
		_initPane(pane) {
			const index = pane.elementIndex;
			if (!pane.supportSidebarToggleView && !this.settings.hideSidebar) {
				pane.supportSidebarToggleView = true;
				pane.$sidebar.removeClass("hidden");
				pane.$body.addClass("has-sidebar");
				pane.$content.addClass("has-sidebar");
				pane.updateSidebarView();
			}
			index.on("beforeUpdateElements", () => pane.matched.clear());
			index.on("updateElements", () => {
				this._readPicks(pane);
				this._showPicks(pane);
				const { elementSelect } = index.view;
				const { addItems } = elementSelect;
				elementSelect.addItems = (items) => {
					addItems.call(elementSelect, items);
					this._showPicks(pane);
				};
			});
			for (const id of this.disabledIds) index.rememberDisabledElementId(id);
			if (this.pane === pane) {
				this.elementIndex = index;
				if (pane.focusTypeSelect) this.$typeSelect.trigger("focus");
			}
		},
		getElementIndexParams() {
			this.focusTypeSelect = this.panes.size > 1 && this.root.$typeSelect.is(":focus");
			return this.base();
		},
		/** The rows that can be selected, by element ID. */
		_rows(pane) {
			const rows = /* @__PURE__ */ new Map();
			(pane.elementIndex?.view?.elementSelect)?.$items.each((_, row) => {
				rows.set(Number($(row).data("id")), $(row));
			});
			return rows;
		},
		/** Bring the picks up to date with the rows someone has selected or deselected. */
		_readPicks(pane) {
			const { picks } = this.root;
			const select = pane.elementIndex?.view?.elementSelect;
			if (!select) return;
			for (const [id, $row] of this._rows(pane)) if (select.isSelected($row)) {
				if (!picks.has(id)) {
					if (!this.settings.multiSelect) picks.clear();
					picks.set(id, {
						...Craft.getElementInfo($row),
						elementType: pane.elementType
					});
				}
				pane.matched.add(id);
			} else if (pane.matched.has(id)) picks.delete(id);
		},
		/** Select the rows that were already picked. */
		_showPicks(pane) {
			const select = pane.elementIndex?.view?.elementSelect;
			for (const [id, $row] of this._rows(pane)) {
				const picked = this.root.picks.has(id);
				if (picked && !select.isSelected($row)) select.selectItem($row);
				else if (!picked && select.isSelected($row)) select.deselectItem($row);
				pane.matched.add(id);
			}
			this.root._drawPicks();
		},
		_drawPicks() {
			this.updateSelectBtnState();
			if (!this.$typeSelect) return;
			const counts = /* @__PURE__ */ new Map();
			for (const { elementType } of this.picks.values()) counts.set(elementType, (counts.get(elementType) ?? 0) + 1);
			this.$typeSelect.children().each((index, option) => {
				const count = this.settings.multiSelect ? counts.get(option.value) : 0;
				const label = elementTypeLabel(this.elementTypes[index], Craft);
				option.textContent = count ? `${label} (${count})` : label;
			});
			const items = this.settings.multiSelect ? [...this.picks.values()] : [];
			this.$picks.empty().toggleClass("hidden", !items.length);
			for (const { id, label } of items) {
				const $remove = $("<button/>", {
					type: "button",
					class: "pk-element-selector__remove",
					"data-icon": "remove",
					"aria-label": Craft.t("app", "Remove {label}", { label })
				});
				$("<li/>", { class: "pk-element-selector__pick" }).append($("<span/>", {
					text: label,
					title: label
				}), $remove).appendTo(this.$picks);
				$remove.on("click", () => this._removePick(id));
			}
			this.updateModalBottomPadding();
		},
		_removePick(id) {
			const at = [...this.picks.keys()].indexOf(id);
			this.picks.delete(id);
			this._showPicks(this.pane);
			const $buttons = this.$picks.find("button");
			const $next = $buttons.eq(Math.min(at, $buttons.length - 1));
			($next.length ? $next : this.$typeSelect).trigger("focus");
		},
		onSelectionChange() {
			this.root._readPicks(this);
			this.root._drawPicks();
		},
		updateSelectBtnState() {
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
			if (this !== root && !this.elementIndex.getSelectedElements().length) return;
			root.elementIndex?.view?.elementSelect?.clearMouseUpTimeout();
			root._readPicks(root.pane);
			if (!root.picks.size) return;
			root.onSelect([...root.picks.values()]);
			if (root.settings.hideOnSelect) root.hide();
		},
		clearPicks() {
			this.picks.clear();
			this.panes.forEach((pane) => this._showPicks(pane));
		},
		/** Set which elements can't be picked, such as the ones that already are. */
		setDisabledElementIds(ids) {
			const next = new Set(ids.map(Number));
			const added = [...next].filter((id) => !this.disabledIds.has(id));
			const removed = [...this.disabledIds].filter((id) => !next.has(id));
			this.disabledIds = next;
			added.forEach((id) => this.picks.delete(id));
			for (const { elementIndex } of this.panes.values()) if (elementIndex?.view) {
				elementIndex.enableElementsById(removed.filter((id) => elementIndex.settings.disabledElementIds.includes(id)));
				elementIndex.disableElementsById(added);
			} else if (elementIndex) {
				removed.forEach((id) => elementIndex.forgetDisabledElementId(id));
				added.forEach((id) => elementIndex.rememberDisabledElementId(id));
			}
			this._drawPicks();
		},
		/** Whether the menu is a bar across the top, for when Craft puts the sidebar behind a button. */
		_typeMenuIsBar() {
			return this.settings.hideSidebar || this.sidebarShouldBeHidden();
		},
		updateSidebarView() {
			if (this.root !== this) this.base();
			else {
				this.$container.toggleClass("pk-element-selector--bar", this._typeMenuIsBar());
				this.pane?.updateSidebarView();
			}
		},
		closeSidebar() {
			if (this.root !== this) this.base();
			else this.pane?.closeSidebar();
		},
		destroy() {
			for (const { elementIndex, $body, $secondaryButtons } of this.panes.values()) {
				elementIndex?.destroy();
				$body.remove();
				$secondaryButtons.remove();
			}
			this.base();
		}
	});
}
/**
* Open Craft's element selector with a menu for switching between element types. Picks last while someone moves
* between types, and are handed over together. With one type, this is Craft's own modal.
*
* Returns the modal, which stays in the page once hidden so it can be shown again. Call `destroy()` when it's no
* longer needed.
*/
function createElementSelectorModal(elementTypes, settings = {}) {
	const { Craft, Garnish, $ } = requireCraftCp();
	if (!elementTypes.length) throw new Error("An element selector needs at least one element type.");
	if (elementTypes.length === 1) {
		const [{ type, sources = null, criteria = null, condition = null }] = elementTypes;
		return Craft.createElementSelectorModal(type, {
			...settings,
			sources,
			criteria,
			condition
		});
	}
	if (!classes$1.has(Craft)) classes$1.set(Craft, createModalClass(Craft, Garnish, $));
	return new (classes$1.get(Craft))(elementTypes, settings);
}
//#endregion
//#region src/components/element-select/element-select-input.ts
var classes = /* @__PURE__ */ new WeakMap();
/** Have Craft render chips for elements of any type. */
async function renderElementChips(items) {
	if (!items.length) return {
		chips: [],
		activate: async () => {}
	};
	const { Craft, $ } = requireCraftCp();
	const groups = /* @__PURE__ */ new Map();
	for (const { type, id, siteId = null } of items) {
		const key = `${type}:${siteId}`;
		const group = groups.get(key) ?? {
			type,
			siteId,
			id: [],
			instances: [{
				context: "field",
				ui: "chip",
				size: "small",
				showActionMenu: true
			}]
		};
		group.id.push(id);
		groups.set(key, group);
	}
	const { data } = await Craft.sendActionRequest("POST", "app/render-elements", { data: { elements: [...groups.values()] } });
	return {
		chips: items.filter(({ id }) => data.elements[id]).map(({ id }) => $(data.elements[id][0])),
		async activate() {
			await Craft.appendHeadHtml(data.headHtml);
			await Craft.appendBodyHtml(data.bodyHtml);
		}
	};
}
/**
* Name the element type of the chip in a list item. The name is a style on the list item, because Craft replaces
* what's in the chip after an edit.
*/
function nameChipType($item, Craft) {
	const name = Craft.elementTypeNames?.[$item.children(".element").data("type")]?.[0];
	if (name) $item[0].style.setProperty("--pk-element-type", JSON.stringify(name));
}
/**
* Craft's element select input, for elements of several types. Adding, replacing, editing, sorting and removing are
* Craft's own, with each element's type read from its chip in place of the one type Craft expects.
*/
function createInputClass(Craft, $) {
	return Craft.BaseElementSelectInput.extend({
		/** Holds back change reports, starting with the ones Craft makes while it's being set up. */
		updating: true,
		getContainer() {
			return this.settings.container;
		},
		/** Show chips that are already chosen. */
		showChips(chips) {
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
		createElementEditor($element, settings) {
			return Craft.createElementEditor($element.data("type"), $element, {
				elementSelectInput: this,
				prevalidate: this.settings.prevalidate,
				...settings
			});
		},
		async onModalSelect(elements) {
			const replacing = this._$replaceElement;
			const slots = this.settings.limit ? this.settings.limit - this.$elements.length + (replacing ? 1 : 0) : elements.length;
			const added = elements.slice(0, slots);
			this.modal?.disable();
			this.modal?.disableCancelBtn();
			this.modal?.disableSelectBtn();
			this.modal?.showFooterSpinner();
			this.elementEditor?.pause();
			this.updating = true;
			try {
				const { chips, activate } = await renderElementChips(added.map(({ id, siteId, elementType }) => ({
					id,
					siteId,
					type: elementType ?? this.settings.elementType
				})));
				if (replacing) {
					this.removeElement(replacing);
					this._$replaceElement = null;
				}
				await this.selectElements(chips.map(($element) => {
					const info = Craft.getElementInfo($element);
					const $row = added.find(({ id }) => id === info.id)?.$element;
					return {
						...info,
						$modalElement: $row?.is(":visible") ? $row : null
					};
				}));
				await activate();
				this.modal?.clearPicks?.();
				this.updateDisabledElementsInModal();
				this.modal?.enable();
				this.modal?.hide();
			} catch (error) {
				this.modal?.enable();
				Craft.cp.displayError(error?.response?.data?.message);
			} finally {
				this.updating = false;
				this.modal?.enableCancelBtn();
				this.modal?.enableSelectBtn();
				this.modal?.hideFooterSpinner();
				this.elementEditor?.resume();
				this.settings.onValueChange();
			}
		},
		createNewElement(elementInfo) {
			const $element = this.base(elementInfo);
			if (!this.settings.name) $element.children("input[type=\"hidden\"]").remove();
			return $element;
		},
		appendElement($element) {
			this.base($element);
			if (this.settings.elementTypes.length > 1) nameChipType($element.parent(), Craft);
		},
		updateDisabledElementsInModal() {
			if (this.modal?.setDisabledElementIds) this.modal.setDisabledElementIds(this.getDisabledElementIds());
			else this.base();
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
			if (!this.updating) this.settings.onValueChange();
		},
		getValue() {
			return this.$elements.toArray().map((element) => {
				const $element = $(element);
				return {
					id: Number($element.data("id")),
					type: $element.data("type"),
					siteId: $element.data("site-id") ?? null
				};
			});
		},
		destroy() {
			this.modal?.destroy();
			this.elementSort?.destroy();
			this.elementSelect?.destroy();
			this.base();
		}
	});
}
/** Set up Craft's element select on a container that has its markup. */
function createElementSelectInput(settings) {
	const { Craft, $ } = requireCraftCp();
	if (!classes.has(Craft)) classes.set(Craft, createInputClass(Craft, $));
	return new (classes.get(Craft))(settings);
}
//#endregion
//#region src/components/element-select/pk-element-select.ts
/** JSON array for Craft/Twig markup. Property assignment is preferred in JavaScript. */
var jsonListConverter = { fromAttribute(value) {
	try {
		const parsed = JSON.parse(value || "[]");
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
} };
/** Frameworks pass a new but equal object on every render, which mustn't rebuild the control under someone. */
var hasChanged = (value, previous) => JSON.stringify(value) !== JSON.stringify(previous);
function sameItems(a, b) {
	return a.length === b.length && a.every(({ id }, index) => Number(id) === Number(b[index].id));
}
var PkElementSelect = class PkElementSelect extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.elementTypes = [];
		this.value = [];
		this.name = "";
		this.limit = null;
		this.selectionLabel = "";
		this.sortable = false;
		this.disabled = false;
		this.disabledElementIds = [];
		this.storageKey = "";
		this.modalSettings = {};
		this.input = null;
		this.shown = null;
		this.missing = [];
		this.loads = 0;
	}
	createRenderRoot() {
		return this;
	}
	connectedCallback() {
		super.connectedCallback();
		adoptElementSelectStyles();
		if (this.hasUpdated) this.show();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.clear();
	}
	updated(changed) {
		if ([...changed.keys()].some((key) => key !== "value" && key !== "disabledElementIds") || !this.shown || !sameItems(this.value, this.shown)) this.show();
		else if (changed.has("disabledElementIds") && this.input) {
			this.input.settings.disabledElementIds = this.disabledElementIds;
			this.input.updateDisabledElementsInModal();
		}
	}
	focus() {
		this.querySelector(".btn.add:not(.hidden), .action-btn")?.focus();
	}
	render() {
		return html`<div class="pk-element-select__content"></div>`;
	}
	get content() {
		return this.querySelector(".pk-element-select__content");
	}
	async show() {
		const { Craft, $ } = requireCraftCp();
		const items = this.value;
		const load = ++this.loads;
		this.shown = items;
		if (items.length && !this.content.childElementCount) this.content.append($("<div class=\"spinner\"/>")[0]);
		let rendered;
		try {
			rendered = await renderElementChips(items);
		} catch {
			if (load === this.loads) {
				this.clear();
				this.shown = items;
				this.content.append($("<p/>", {
					class: "error",
					text: translatePluginKit(elementSelectLabels.loadError)
				})[0]);
			}
			return;
		}
		if (load !== this.loads) return;
		const { chips, activate } = rendered;
		const ids = new Set(chips.map(($chip) => Number($chip.data("id"))));
		this.clear();
		this.shown = items;
		this.missing = items.filter(({ id }) => !ids.has(Number(id)));
		const $list = $("<ul/>", { class: "elements chips chips-small" });
		const $container = $("<div/>", { class: "elementselect" }).append($list).appendTo(this.content);
		if (this.disabled) for (const $chip of chips) {
			const $item = $("<li/>").append($chip).appendTo($list);
			if (this.elementTypes.length > 1) nameChipType($item, Craft);
		}
		else this.createInput($container, chips, Craft, $);
		Craft.cp.elementThumbLoader.load($list);
		await activate();
	}
	createInput($container, chips, Craft, $) {
		const label = this.selectionLabel || Craft.t("app", "Choose");
		if (this.name) $("<input/>", {
			type: "hidden",
			name: this.name,
			value: ""
		}).prependTo($container);
		$("<div class=\"flex\"/>").append($("<button/>", {
			type: "button",
			class: "btn add icon dashed wrap",
			text: label
		})).append("<div class=\"spinner hidden\"/>").appendTo($container);
		this.input = createElementSelectInput({
			container: $container,
			name: this.name,
			elementTypes: this.elementTypes,
			elementType: this.elementTypes[0]?.type,
			limit: this.limit,
			sortable: this.sortable,
			disabledElementIds: this.disabledElementIds,
			modalStorageKey: this.storageKey || null,
			modalSettings: {
				modalTitle: label,
				...this.modalSettings
			},
			onValueChange: () => this.handleInputChange()
		});
		this.input.showChips(chips);
	}
	handleInputChange() {
		const value = [...this.input.getValue(), ...this.missing];
		if (sameItems(value, this.value)) return;
		this.shown = value;
		this.value = value;
		this.dispatchEvent(new CustomEvent("pk-change", {
			detail: { value },
			bubbles: true,
			composed: true
		}));
		this.dispatchEvent(new Event("change", {
			bubbles: true,
			composed: true
		}));
	}
	clear() {
		this.loads += 1;
		this.shown = null;
		this.missing = [];
		if (this.hasUpdated && this.content.childElementCount) {
			const { $ } = requireCraftCp();
			$(this.content).find(".action-btn").each((_, button) => {
				const menu = $(button).data("disclosureMenu");
				menu?.$container.remove();
				menu?.destroy();
			});
			this.input?.destroy();
			this.content.replaceChildren();
		}
		this.input = null;
	}
};
__decorate([property({
	attribute: "element-types",
	converter: jsonListConverter,
	hasChanged
})], PkElementSelect.prototype, "elementTypes", void 0);
__decorate([property({ converter: jsonListConverter })], PkElementSelect.prototype, "value", void 0);
__decorate([property()], PkElementSelect.prototype, "name", void 0);
__decorate([property({ type: Number })], PkElementSelect.prototype, "limit", void 0);
__decorate([property({ attribute: "selection-label" })], PkElementSelect.prototype, "selectionLabel", void 0);
__decorate([property({ type: Boolean })], PkElementSelect.prototype, "sortable", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkElementSelect.prototype, "disabled", void 0);
__decorate([property({
	attribute: "disabled-element-ids",
	converter: jsonListConverter,
	hasChanged
})], PkElementSelect.prototype, "disabledElementIds", void 0);
__decorate([property({ attribute: "storage-key" })], PkElementSelect.prototype, "storageKey", void 0);
__decorate([property({
	attribute: false,
	hasChanged
})], PkElementSelect.prototype, "modalSettings", void 0);
PkElementSelect = __decorate([customElement("pk-element-select")], PkElementSelect);
//#endregion
export { createElementSelectorModal as n, PkElementSelect as t };

//# sourceMappingURL=pk-element-select-BiS0gSu7.js.map