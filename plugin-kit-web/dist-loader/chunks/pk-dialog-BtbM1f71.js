import { t as getCraftHost } from "./craftHost-aruM3MiC.js";
import { c as unlockBodyScrolling, f as getDismissiblesAbove, g as unregisterDismissible, h as registerDismissible, l as yieldBodyScrolling, m as isTopDismissible, o as lockBodyScrolling, p as getTopDismissible, u as isFromModalAbove } from "./pk-a11y-HKDreArT.js";
import { _ as i, c as r, d as o, g as b, l as n, m as A, o as e, s as e$1, u as customElement } from "./lit-CF2z8Mxl.js";
import { c as __decorate, l as PkElement } from "./pk-base-BcA0-_NA.js";
import { at as xmark } from "./icons-DwCpnq8R.js";
import { n as renderIconHtml } from "./render-C-pfUipf.js";
import { i as PkShowEvent, n as PkAfterShowEvent, r as PkHideEvent, t as PkAfterHideEvent } from "./overlay-lifecycle-C582MGBJ.js";
import { t as animateWithClass } from "./animate-with-class-CjTZI0NU.js";
//#region src/utils/craft-host-modal.ts
/**
* Craft CP Garnish modals (element selector, asset picker, …) live in normal
* document stacking — not the browser top layer. Native `<dialog>.showModal()`
* always paints above them, so open kit dialogs must briefly yield.
*/
var HOST_MODAL_SELECTOR = ".modal-shade, .modal";
var isVisiblyShown = (element) => {
	const style = getComputedStyle(element);
	return style.display !== "none" && style.visibility !== "hidden" && Number.parseFloat(style.opacity || "1") > 0;
};
var visibleHostModals = (root) => Array.from(root.querySelectorAll(HOST_MODAL_SELECTOR)).filter((node) => node instanceof HTMLElement && !node.closest("pk-dialog") && isVisiblyShown(node));
/**
* Watch the document for Craft modal mount/unmount and invoke `onChange`
* whenever presence flips. Used by `pk-dialog` to leave/re-enter the top layer.
*/
function observeCraftHostModal(onChange, options = {}) {
	const doc = options.getDocument?.() ?? document;
	const root = options.root ?? doc.body;
	const existing = new Set(options.ignoreExisting ? visibleHostModals(doc) : []);
	const hasNewModal = () => visibleHostModals(doc).some((node) => !existing.has(node));
	let lastOpen = hasNewModal();
	const emit = () => {
		const next = hasNewModal();
		if (next === lastOpen) return;
		lastOpen = next;
		onChange(next);
	};
	const observer = new MutationObserver(() => {
		emit();
	});
	observer.observe(root, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: [
			"class",
			"style",
			"hidden"
		]
	});
	const intervalId = window.setInterval(emit, 250);
	return { disconnect: () => {
		observer.disconnect();
		window.clearInterval(intervalId);
	} };
}
//#endregion
//#region src/utils/focus-memory.ts
/** The deepest focused element, following focus into each component. */
var deepActiveElement = () => {
	let active = document.activeElement;
	while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
	return active instanceof HTMLElement ? active : null;
};
var contentOf = (control) => {
	return control.isContentEditable ? `${control.querySelectorAll("*").length}:${control.textContent}` : String(control.value ?? "");
};
/** Chrome selects all of a field's text when its component is focused, and Safari moves the caret of editable content to its start. */
var rememberCaret = (control) => {
	if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
		const { selectionStart, selectionEnd, selectionDirection } = control;
		return selectionStart === null ? null : () => control.setSelectionRange(selectionStart, selectionEnd, selectionDirection ?? void 0);
	}
	const selection = document.getSelection();
	if (!control.isContentEditable || !selection?.anchorNode || !selection.focusNode) return null;
	const { anchorNode, anchorOffset, focusNode, focusOffset } = selection;
	return () => {
		if (control.contains(anchorNode) && control.contains(focusNode)) document.getSelection()?.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
	};
};
/** Remember a focused control and its caret, for something that moves focus away and has to give it back. */
var rememberFocus = (control) => {
	const content = contentOf(control);
	const restoreCaret = rememberCaret(control);
	const isCurrent = () => contentOf(control) === content;
	return {
		control,
		isCurrent,
		restore: () => {
			if (!control.isConnected || control === document.body) return false;
			control.focus({ preventScroll: true });
			if (deepActiveElement() !== control) return false;
			if (isCurrent()) restoreCaret?.();
			return true;
		}
	};
};
//#endregion
//#region src/components/dialog/pk-dialog.styles.ts
var pkDialogStyles = i`
    @layer pk-component {
        :host {
            /* Not display:contents — that flattens the trigger slot into flex parents
               (e.g. playground cards) and stretches pk-button full width, same class of
               bug as the dropdown host. Dialog host is display none/block, not contents. */
            display: inline-block;
            width: fit-content;
            max-width: 100%;
            align-self: flex-start;
            flex: none;
            vertical-align: middle;
        }

        /*
         * Controlled dialogs (no slot="trigger") — panel is top-layer / fixed while
         * yielding. An inline-block host still sizes to the open <dialog> box in some
         * engines and expands parents (Formie nested field cards grow a blank gap).
         *
         * Zero box ≠ gone from the tree: Tailwind space-y-* uses :not(:last-child) on
         * DOM siblings, so an in-tree host still steals last-child and margins the
         * previous sibling. Prefer flex/grid gap-* (skips out-of-flow children), or
         * mount overlays outside the spaced stack. True light-DOM portal would also fix it.
         */
        :host(:not([data-has-trigger])) {
            position: absolute;
            width: 0;
            height: 0;
            max-width: none;
            margin: 0;
            padding: 0;
            overflow: visible;
            vertical-align: unset;
        }

        .dialog {
            display: flex;
            flex-direction: column;
            width: min(100%, var(--pk-dialog-width, var(--pk-dialog-max-width, 32rem)));
            min-width: var(--pk-dialog-min-width, 0);
            /* Keep UA :modal inset (0) — that + margin:auto centers the panel. Do not
             * unset inset; it breaks centering (field edit landed top-left). */
            height: var(--pk-dialog-height, fit-content);
            min-height: var(--pk-dialog-min-height, 0);
            max-height: var(--pk-dialog-max-height, calc(100vh - 2rem));
            margin: auto;
            padding: 0;
            /* v1 DialogContent: no CSS border — edge is the 1px ring inside --pk-shadow-modal. */
            border: 0;
            border-radius: var(--pk-radius-lg);
            background: var(--pk-color-white);
            box-shadow: var(--pk-shadow-modal);
            color: var(--pk-color-gray-900);
            overflow: hidden;
            opacity: 1;
            transform: scale(1);
        }

        .dialog:focus,
        .dialog:focus-visible {
            outline: none;
        }

        .dialog:not([open]) {
            display: none;
        }

        .dialog--wide {
            --pk-dialog-max-width: 42rem;
        }

        /* motion only via animateWithClass — never auto-animate on [open] alone. */
        .dialog.show {
            animation: pk-dialog-in 0.15s ease;
        }

        .dialog.hide {
            animation: pk-dialog-out 0.15s ease forwards;
        }

        .dialog.pulse {
            animation: pk-dialog-pulse 0.25s ease;
        }

        @keyframes pk-dialog-in {
            from {
                opacity: 0;
                transform: scale(0.95);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes pk-dialog-out {
            from {
                opacity: 1;
                transform: scale(1);
            }

            to {
                opacity: 0;
                transform: scale(0.95);
            }
        }

        @keyframes pk-dialog-pulse {
            0%, 100% {
                transform: scale(1);
            }

            50% {
                transform: scale(0.98);
            }
        }

        .dialog.show::backdrop {
            animation: pk-dialog-backdrop-in 0.15s ease;
        }

        .dialog.hide::backdrop {
            animation: pk-dialog-backdrop-in 0.15s ease reverse;
        }

        .dialog::backdrop {
            background: hsl(from var(--pk-color-gray-900) h s l / 0.2);
            opacity: 1;
        }

        @keyframes pk-dialog-backdrop-in {
            from {
                opacity: 0;
            }

            to {
                opacity: 1;
            }
        }

        .header {
            position: relative;
            display: flex;
            flex-shrink: 0;
            flex-direction: column;
            gap: 0.2rem;
            padding: 1rem;
            border-bottom: 1px solid var(--pk-color-gray-150);
            border-radius: var(--pk-radius-lg) var(--pk-radius-lg) 0 0;
            background: #f3f7fb;
            text-align: left;
        }

        .title {
            margin: 0;
            padding-inline-end: 2rem;
            font-size: 0.9375rem;
            font-weight: 600;
            line-height: 1.2;
            color: var(--pk-color-gray-900);
        }

        .description {
            margin: 0;
            padding-inline-end: 2rem;
            font-size: 0.75rem;
            font-weight: 400;
            line-height: 1.4;
            color: var(--pk-color-gray-500);
        }

        .close {
            --pk-dialog-close-focus-padding: 0.25rem;
            position: absolute;
            top: calc(1rem - var(--pk-dialog-close-focus-padding));
            right: calc(1rem - var(--pk-dialog-close-focus-padding));
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: calc(1.125rem + 2 * var(--pk-dialog-close-focus-padding));
            height: calc(1.125rem + 2 * var(--pk-dialog-close-focus-padding));
            margin: 0;
            padding: var(--pk-dialog-close-focus-padding);
            border: 0;
            border-radius: var(--pk-radius-sm);
            background: transparent;
            color: var(--pk-color-gray-600);
            cursor: pointer;
            line-height: 0;
            opacity: 0.7;
            transition: opacity 0.12s ease;
            box-sizing: border-box;
        }

        .close-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            line-height: 0;
        }

        .close-icon svg {
            display: block;
            width: 1.125rem;
            height: 1.125rem;
        }

        .close:hover {
            opacity: 1;
            background: transparent;
        }

        .close:focus-visible {
            opacity: 1;
            box-shadow: 0 0 0 2px var(--pk-color-gray-600);
        }

        .body {
            flex: 1 1 auto;
            min-height: 0;
            overflow: auto;
            padding: 0;
            /* v1 DialogContent inherited CP text defaults (14px / gray-700) — do not
             * downshift body copy to sm/gray-600 or slotted content reads smaller than v1. */
            font-size: var(--pk-font-size-base);
            line-height: 1.5;
            color: var(--pk-color-gray-700);
        }

        .body--padded {
            padding: 1rem;
        }

        .footer {
            display: flex;
            flex-shrink: 0;
            flex-direction: row;
            justify-content: flex-end;
            gap: 0.5rem;
            padding: 0.625rem 1rem;
            border-top: 1px solid var(--pk-color-gray-150);
            border-radius: 0 0 var(--pk-radius-lg) var(--pk-radius-lg);
            background: #e4edf6;
        }
    }
`;
//#endregion
//#region src/components/dialog/pk-dialog.ts
var _PkDialog;
var CLOSE_ICON = renderIconHtml(xmark);
/** `contains()` that also crosses shadow roots between `node` and `container`. */
var composedContains = (container, node) => {
	let current = node;
	while (current) {
		if (current === container) return true;
		current = current.parentNode ?? (current instanceof ShadowRoot ? current.host : null);
	}
	return false;
};
var isDropdownMenu = (node) => {
	return node instanceof HTMLElement && node.localName === "pk-dropdown-menu";
};
/** The menu that focus is in, or that's open, as a dialog opens. */
var openingMenu = (active) => {
	let current = active;
	while (current) {
		if (isDropdownMenu(current)) return current;
		current = current.parentNode ?? (current instanceof ShadowRoot ? current.host : null);
	}
	const topOverlay = getTopDismissible();
	return isDropdownMenu(topOverlay) ? topOverlay : null;
};
/**
* Where focus goes when a dialog closes: the control that had it, or the menu's trigger when a menu item opened the
* dialog, since the menu has closed by then and its items can't take focus.
*/
var focusReturnTarget = () => {
	const active = deepActiveElement();
	const trigger = openingMenu(active)?.getTrigger();
	return trigger && !(active && composedContains(trigger, active)) ? trigger : active;
};
var PkDialog = class PkDialog extends PkElement {
	static {
		_PkDialog = this;
	}
	constructor(..._args) {
		super(..._args);
		this.open = false;
		this.label = "";
		this.description = "";
		this.disablePointerDismissal = false;
		this.withoutHeader = false;
		this.withoutBodyPadding = false;
		this.disableScrollLock = false;
		this.size = "default";
		this.triggerElement = null;
		this.previouslyFocused = [];
		this.yieldingToHostModal = false;
		this.yieldedFocus = null;
		this.hostModalObserver = null;
		this.yieldBox = null;
		this.pressBelowOverlay = null;
		this.handleWindowPointerDown = (event) => {
			this.pressBelowOverlay = isTopDismissible(this) ? null : event;
		};
		this.escapeAbove = null;
		this.handleWindowKeyDown = (event) => {
			this.escapeAbove = event.key === "Escape" && isFromModalAbove(event, this) ? event : null;
		};
		this.handleDocumentKeyDown = (event) => {
			if (this.yieldingToHostModal) return;
			if (event === this.escapeAbove) return;
			if (event.isComposing || event.keyCode === 229) return;
			if (event.key === "Escape" && this.open && isTopDismissible(this) && !this.isInOpenMenu(event)) {
				event.preventDefault();
				event.stopPropagation();
				this.requestClose("escape");
			}
		};
		this.onHostModalPresenceChange = (hostModalOpen) => {
			if (hostModalOpen) this.yieldToHostModal();
			else this.restoreFromHostModal();
		};
		this.showing = false;
		this.isClosing = false;
		this.transitionId = 0;
		this.handleDialogCancel = (event) => {
			event.preventDefault();
			if (!this.dialogElement.classList.contains("hide") && isTopDismissible(this)) this.requestClose("escape");
		};
		this.handleDialogClick = (event) => {
			if (event.composedPath().some((node) => node instanceof Element && node.matches("[data-dialog=\"close\"], [data-dialog-close]"))) {
				event.stopPropagation();
				this.requestClose("close-button");
			}
		};
		this.handleDialogPointerDown = async (event) => {
			if (event.target !== this.dialogElement) return;
			if (event === this.pressBelowOverlay || !isTopDismissible(this)) return;
			if (!this.disablePointerDismissal) {
				this.requestClose("pointer-dismiss");
				return;
			}
			await animateWithClass(this.dialogElement, "pulse");
		};
		this.onTriggerClick = (event) => {
			event.preventDefault();
			this.open = true;
		};
		this.onFooterSlotChange = () => {
			this.requestUpdate();
		};
	}
	static {
		this.styles = pkDialogStyles;
	}
	/** Light-DOM `slot="header"` only — ignore built-in header fallback inside the shadow slot. */
	hasCustomHeaderSlot() {
		return this.querySelector(":scope > [slot=\"header\"]") !== null;
	}
	/**
	* Whether a key was pressed in an open menu inside this dialog. The menu closes itself. It can come from another
	* plugin's older copy of Plugin Kit, which keeps a stack of its own, so `isTopDismissible()` doesn't know about it.
	*/
	isInOpenMenu(event) {
		const path = event.composedPath();
		return path.slice(0, Math.max(path.indexOf(this), 0)).some((node) => isDropdownMenu(node) && node.open);
	}
	/** Pin modeless dialog to the viewport box it had under `showModal`. */
	applyYieldPosition(box) {
		const el = this.dialogElement;
		el.style.position = "fixed";
		el.style.top = `${box.top}px`;
		el.style.left = `${box.left}px`;
		el.style.width = `${box.width}px`;
		el.style.height = `${box.height}px`;
		el.style.margin = "0";
		el.style.maxHeight = "none";
		el.style.zIndex = "99";
		el.toggleAttribute("data-yielding", true);
	}
	clearYieldPosition() {
		const el = this.dialogElement;
		if (!el) return;
		el.style.position = "";
		el.style.top = "";
		el.style.left = "";
		el.style.width = "";
		el.style.height = "";
		el.style.margin = "";
		el.style.maxHeight = "";
		el.style.zIndex = "";
		el.removeAttribute("data-yielding");
		this.yieldBox = null;
	}
	/** Demote `showModal` → `show` so Craft Garnish can paint above (not inert/under). */
	yieldToHostModal() {
		if (this.yieldingToHostModal || !this.open || !this.dialogElement?.open) return;
		const rect = this.dialogElement.getBoundingClientRect();
		this.yieldBox = {
			top: rect.top,
			left: rect.left,
			width: rect.width,
			height: rect.height
		};
		this.yieldingToHostModal = true;
		const active = deepActiveElement();
		const focus = active && rememberFocus(active);
		try {
			this.dialogElement.close();
			this.dialogElement.show();
			this.applyYieldPosition(this.yieldBox);
			yieldBodyScrolling(this);
			this.keepFocus(focus);
			this.rememberYieldedFocus(focus);
		} catch {
			this.yieldingToHostModal = false;
			this.clearYieldPosition();
		}
	}
	/**
	* `show()` and `showModal()` focus the first control, usually the close button, where the next Space or Enter
	* would close the dialog. The panel does nothing with those keys, so it takes focus when nothing else can.
	*/
	keepFocus(...memories) {
		if (!memories.some((memory) => memory?.restore())) this.dialogElement.focus({ preventScroll: true });
	}
	rememberYieldedFocus(focus) {
		this.yieldedFocus = focus && composedContains(this, focus.control) ? focus : null;
		this.yieldedFocus?.control.addEventListener("blur", () => {
			if (focus && this.yieldedFocus === focus) this.yieldedFocus = rememberFocus(focus.control);
		}, { once: true });
	}
	/** What to focus when Craft's modal closes. Focus that's already back in the dialog comes first. */
	returningFocus() {
		const active = deepActiveElement();
		const yielded = this.yieldedFocus;
		if (!active || active === this.dialogElement || !composedContains(this, active)) return yielded;
		return yielded?.control === active && yielded.isCurrent() ? yielded : rememberFocus(active);
	}
	/** Restore top-layer modal after Craft Garnish closes. */
	restoreFromHostModal() {
		if (!this.yieldingToHostModal) return;
		this.yieldingToHostModal = false;
		this.clearYieldPosition();
		if (!this.open || !this.dialogElement) return;
		if (!this.disableScrollLock) lockBodyScrolling(this);
		const dialogsAbove = getDismissiblesAbove(this).filter((overlay) => overlay instanceof _PkDialog);
		const focused = dialogsAbove.length ? deepActiveElement() : null;
		const returning = this.returningFocus();
		const yielded = this.yieldedFocus;
		this.yieldedFocus = null;
		dialogsAbove.filter((dialog) => dialog.yieldingToHostModal).forEach((dialog) => {
			dialog.yieldedFocus = dialog.returningFocus();
		});
		try {
			if (this.dialogElement.open) this.dialogElement.close();
			this.dialogElement.showModal();
		} catch {}
		dialogsAbove.forEach((dialog) => dialog.reenterTopLayer());
		if (focused?.isConnected && dialogsAbove.some((dialog) => composedContains(dialog, focused))) focused.focus({ preventScroll: true });
		else this.keepFocus(returning, yielded);
	}
	/** Re-enter the top layer above dialogs that returned to it after this one opened. */
	reenterTopLayer() {
		if (!this.open || this.isClosing || this.yieldingToHostModal || !this.dialogElement?.matches(":modal")) return;
		try {
			this.dialogElement.close();
			this.dialogElement.showModal();
		} catch {}
	}
	firstUpdated() {
		if (this.open) this.show();
	}
	disconnectedCallback() {
		this.transitionId++;
		this.showing = false;
		this.isClosing = false;
		if (!this.disableScrollLock) unlockBodyScrolling(this);
		this.removeOpenListeners();
		super.disconnectedCallback();
	}
	updated(changed) {
		super.updated(changed);
		if (!changed.has("open") || !this.hasUpdated) return;
		this.handleOpenChange();
	}
	/** `handleOpenChange` — declarative `open` drives show/close. */
	handleOpenChange() {
		if (this.open && (!this.dialogElement.open || this.isClosing)) this.show();
		else if (!this.open && this.dialogElement.open && !this.isClosing) this.requestClose("api");
	}
	/** Shows the dialog —  `show()`. */
	async show(_source = "api") {
		if (this.showing || this.dialogElement?.open && !this.isClosing) return;
		const transitionId = ++this.transitionId;
		this.isClosing = false;
		this.showing = true;
		this.dialogElement.classList.remove("hide");
		try {
			const showEvent = new PkShowEvent();
			if (!this.dispatchEvent(showEvent)) {
				this.open = false;
				return;
			}
			if (!this.dialogElement.open) this.previouslyFocused = [focusReturnTarget(), document.activeElement];
			this.addOpenListeners();
			this.open = true;
			if (!this.dialogElement.open) this.dialogElement.showModal();
			if (!this.disableScrollLock) lockBodyScrolling(this);
			requestAnimationFrame(() => {
				if (transitionId !== this.transitionId || !this.isConnected) return;
				const elementToFocus = this.querySelector("[autofocus]");
				if (elementToFocus) {
					(elementToFocus.shadowRoot?.querySelector("input, textarea, select, button") ?? elementToFocus).focus({ preventScroll: true });
					return;
				}
				this.dialogElement.focus({ preventScroll: true });
			});
			await animateWithClass(this.dialogElement, "show");
			if (transitionId !== this.transitionId || !this.isConnected) return;
			this.dispatchEvent(new CustomEvent("pk-open-change", {
				detail: { open: true },
				bubbles: true,
				composed: true
			}));
			this.dispatchEvent(new PkAfterShowEvent());
		} finally {
			if (transitionId === this.transitionId) this.showing = false;
		}
	}
	async hide(source = "unknown") {
		await this.requestClose(source);
	}
	closeDialog() {
		this.requestClose("close-button");
	}
	/** `requestClose()`. */
	async requestClose(source = "unknown") {
		if (this.isClosing || !this.dialogElement?.open) return;
		const hideEvent = new PkHideEvent(typeof source === "string" ? source : "close-button");
		if (!this.dispatchEvent(hideEvent)) {
			this.open = true;
			await animateWithClass(this.dialogElement, "pulse");
			return;
		}
		const transitionId = ++this.transitionId;
		this.isClosing = true;
		this.showing = false;
		this.open = false;
		this.dialogElement.classList.remove("show");
		this.removeOpenListeners();
		await animateWithClass(this.dialogElement, "hide");
		if (transitionId !== this.transitionId || !this.isConnected) return;
		this.isClosing = false;
		this.dialogElement.close();
		if (!this.disableScrollLock) unlockBodyScrolling(this);
		const restoreFocus = this.previouslyFocused;
		this.previouslyFocused = [];
		window.setTimeout(() => {
			if (transitionId === this.transitionId && !this.open) restoreFocus.some((element) => {
				element?.focus({ preventScroll: true });
				return element?.matches(":focus-within");
			});
		}, 0);
		this.dispatchEvent(new PkAfterHideEvent());
		this.dispatchEvent(new CustomEvent("pk-open-change", {
			detail: { open: false },
			bubbles: true,
			composed: true
		}));
	}
	/** Recovery hook — clears hung modal state from overlay races. */
	forceOverlayReset() {
		this.transitionId++;
		this.showing = false;
		this.isClosing = false;
		this.open = false;
		this.yieldingToHostModal = false;
		this.clearYieldPosition();
		this.removeOpenListeners();
		if (this.dialogElement?.open) try {
			this.dialogElement.close();
		} catch {}
		this.dialogElement?.classList.remove("hide", "show", "pulse");
		if (!this.disableScrollLock) unlockBodyScrolling(this);
	}
	addOpenListeners() {
		document.addEventListener("keydown", this.handleDocumentKeyDown);
		window.addEventListener("keydown", this.handleWindowKeyDown, true);
		window.addEventListener("pointerdown", this.handleWindowPointerDown, true);
		registerDismissible(this);
		this.removeCraftLayer ??= getCraftHost()?.addDialogLayer?.(this);
		this.hostModalObserver?.disconnect();
		this.hostModalObserver = observeCraftHostModal(this.onHostModalPresenceChange, { ignoreExisting: true });
	}
	removeOpenListeners() {
		document.removeEventListener("keydown", this.handleDocumentKeyDown);
		window.removeEventListener("keydown", this.handleWindowKeyDown, true);
		window.removeEventListener("pointerdown", this.handleWindowPointerDown, true);
		this.pressBelowOverlay = null;
		this.escapeAbove = null;
		unregisterDismissible(this);
		this.removeCraftLayer?.();
		this.removeCraftLayer = void 0;
		this.hostModalObserver?.disconnect();
		this.hostModalObserver = null;
		this.yieldingToHostModal = false;
		this.yieldedFocus = null;
		this.clearYieldPosition();
	}
	syncHasTriggerAttribute() {
		this.toggleAttribute("data-has-trigger", Boolean(this.triggerElement));
	}
	onTriggerSlotChange(event) {
		const [trigger] = event.target.assignedElements({ flatten: true });
		if (this.triggerElement) this.triggerElement.removeEventListener("click", this.onTriggerClick);
		this.triggerElement = trigger ?? null;
		this.syncHasTriggerAttribute();
		if (this.triggerElement) this.triggerElement.addEventListener("click", this.onTriggerClick);
	}
	render() {
		const showBuiltInHeader = !this.hasCustomHeaderSlot() && !this.withoutHeader && Boolean(this.label);
		const padBody = showBuiltInHeader && !this.withoutBodyPadding;
		const hasFooter = this.querySelector(":scope > [slot=\"footer\"]") !== null;
		return b`
            <slot name="trigger" @slotchange=${this.onTriggerSlotChange}></slot>
            <dialog
                part="panel"
                aria-label=${this.label || A}
                class=${e({
			dialog: true,
			open: this.open,
			"dialog--wide": this.size === "wide"
		})}
                tabindex="-1"
                @cancel=${this.handleDialogCancel}
                @click=${this.handleDialogClick}
                @pointerdown=${this.handleDialogPointerDown}
            >
                <slot name="header">
                    ${showBuiltInHeader ? b`
                            <header part="header" class="header">
                                <h2 part="title" class="title">
                                    <slot name="label">${this.label}</slot>
                                </h2>
                                ${this.description ? b`
                                        <p part="description" class="description">
                                            <slot name="description">${this.description}</slot>
                                        </p>
                                    ` : b`<slot name="description" hidden></slot>`}
                                <button type="button" class="close" data-dialog="close" aria-label="Close">
                                    <span class="close-icon" aria-hidden="true">${o(CLOSE_ICON)}</span>
                                </button>
                            </header>
                        ` : A}
                </slot>
                <div
                    part="body"
                    class=${e({
			body: true,
			"body--padded": padBody
		})}
                >
                    <slot></slot>
                </div>
                ${hasFooter ? b`
                        <footer part="footer" class="footer">
                            <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
                        </footer>
                    ` : b`<slot name="footer" @slotchange=${this.onFooterSlotChange} hidden></slot>`}
            </dialog>
        `;
	}
};
__decorate([n({
	type: Boolean,
	reflect: true
})], PkDialog.prototype, "open", void 0);
__decorate([n()], PkDialog.prototype, "label", void 0);
__decorate([n()], PkDialog.prototype, "description", void 0);
__decorate([n({
	attribute: "disable-pointer-dismissal",
	type: Boolean,
	reflect: true
})], PkDialog.prototype, "disablePointerDismissal", void 0);
__decorate([n({
	attribute: "without-header",
	type: Boolean,
	reflect: true
})], PkDialog.prototype, "withoutHeader", void 0);
__decorate([n({
	attribute: "without-body-padding",
	type: Boolean,
	reflect: true
})], PkDialog.prototype, "withoutBodyPadding", void 0);
__decorate([n({
	attribute: "disable-scroll-lock",
	type: Boolean,
	reflect: true
})], PkDialog.prototype, "disableScrollLock", void 0);
__decorate([n({ reflect: true })], PkDialog.prototype, "size", void 0);
__decorate([e$1("dialog")], PkDialog.prototype, "dialogElement", void 0);
__decorate([r()], PkDialog.prototype, "triggerElement", void 0);
PkDialog = _PkDialog = __decorate([customElement("pk-dialog")], PkDialog);
//#endregion
export { PkDialog as t };
