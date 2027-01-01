import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { customElement, property, query, state } from '../../decorators.js';
import type { PropertyValues } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { getCraftHost } from '@verbb/plugin-kit-core/host';

import {
    getDismissiblesAbove,
    getTopDismissible,
    isTopDismissible,
    registerDismissible,
    unregisterDismissible,
} from '../../a11y/dismissible-stack.js';
import { lockBodyScrolling, unlockBodyScrolling, yieldBodyScrolling } from '../../a11y/scroll-lock.js';
import { PkElement } from '../../base/pk-element.js';
import { xmark, renderIconHtml } from '../../icons/index.js';
import {
    PkAfterHideEvent,
    PkAfterShowEvent,
    PkHideEvent,
    PkShowEvent,
    type PkOverlaySource,
} from '../../events/overlay-lifecycle.js';
import { animateWithClass } from '../../utils/animate-with-class.js';
import type { PkDropdownMenu } from '../dropdown-menu/pk-dropdown-menu.js';
import { observeCraftHostModal, type CraftHostModalObserver } from '../../utils/craft-host-modal.js';
import { deepActiveElement, rememberFocus, type FocusMemory } from '../../utils/focus-memory.js';
import { isFromModalAbove } from '../../utils/modal-above.js';
import { pkDialogStyles } from './pk-dialog.styles.js';

const CLOSE_ICON = renderIconHtml(xmark);

/** `contains()` that also crosses shadow roots between `node` and `container`. */
const composedContains = (container: Node, node: Node): boolean => {
    let current: Node | null = node;

    while (current) {
        if (current === container) {
            return true;
        }

        current = current.parentNode ?? (current instanceof ShadowRoot ? current.host : null);
    }

    return false;
};

const isDropdownMenu = (node: unknown): node is PkDropdownMenu => {
    return node instanceof HTMLElement && node.localName === 'pk-dropdown-menu';
};

/** The menu that focus is in, or that's open, as a dialog opens. */
const openingMenu = (active: HTMLElement | null): PkDropdownMenu | null => {
    let current: Node | null = active;

    while (current) {
        if (isDropdownMenu(current)) {
            return current;
        }

        current = current.parentNode ?? (current instanceof ShadowRoot ? current.host : null);
    }

    // Safari doesn't focus a clicked button, so a clicked menu item leaves no focus to go by.
    const topOverlay = getTopDismissible();

    return isDropdownMenu(topOverlay) ? topOverlay : null;
};

/**
 * Where focus goes when a dialog closes: the control that had it, or the menu's trigger when a menu item opened the
 * dialog, since the menu has closed by then and its items can't take focus.
 */
const focusReturnTarget = (): HTMLElement | null => {
    const active = deepActiveElement();
    const trigger = openingMenu(active)?.getTrigger();

    return trigger && !(active && composedContains(trigger, active)) ? trigger : active;
};

/**
 * Modal dialog — literal  `pk-dialog` lifecycle with Plugin Kit styling.
 *
 * Craft CP Garnish modals (asset/element selectors) are not top-layer. While one
 * is open, this dialog temporarily uses `show()` instead of `showModal()` so the
 * Craft UI can stack above — same interop intent as v1 Base UI dialog + `.modal`.
 *
 * @slot trigger - Opens the dialog (optional — use `open` for declarative control)
 * @slot header - Custom header region (replaces the built-in `label` header)
 * @slot label - Dialog title
 * @slot footer - Dialog footer actions
 * @slot - Dialog body
 *
 * @csspart panel - Native dialog element
 * @csspart header - Header region
 * @csspart body - Body region
 * @csspart footer - Footer region
 */
@customElement('pk-dialog')
export class PkDialog extends PkElement {
    static override styles = pkDialogStyles;

    @property({ type: Boolean, reflect: true })
    open = false;

    @property()
    label = '';

    /** Optional subtitle under the title in the built-in header. */
    @property()
    description = '';

    /** Maps to  `light-dismiss` (inverted). */
    @property({ attribute: 'disable-pointer-dismissal', type: Boolean, reflect: true })
    disablePointerDismissal = false;

    @property({ attribute: 'without-header', type: Boolean, reflect: true })
    withoutHeader = false;

    /**
     * Opt out of the default 1rem body padding applied when the built-in header is shown.
     * Use for flush layouts (sidebars, full-bleed pickers) that own their own inset.
     */
    @property({ attribute: 'without-body-padding', type: Boolean, reflect: true })
    withoutBodyPadding = false;

    /**
     * Skip document scroll lock while open. Useful for labs / rare cases where the
     * page should keep scrolling under the modal (native dialog still traps focus).
     */
    @property({ attribute: 'disable-scroll-lock', type: Boolean, reflect: true })
    disableScrollLock = false;

    @property({ reflect: true })
    size: 'default' | 'wide' = 'default';

    @query('dialog')
    private dialogElement!: HTMLDialogElement;

    @state()
    private triggerElement: HTMLElement | null = null;

    /** Focus targets for when this closes, best first. The page's own active element stands in for an opener that's gone. */
    private previouslyFocused: (HTMLElement | null)[] = [];

    /** True while demoted from `showModal` so a Craft Garnish modal can stack above. */
    private yieldingToHostModal = false;

    /** The control that had focus in this dialog when it yielded. */
    private yieldedFocus: FocusMemory | null = null;

    private hostModalObserver: CraftHostModalObserver | null = null;

    /** Takes this dialog off Craft's keyboard layers. Without a layer, Craft gives Escape to whatever is behind the dialog. */
    private removeCraftLayer: (() => void) | undefined;

    /** Inline box captured before yield — cleared on restore. */
    private yieldBox: { top: number; left: number; width: number; height: number } | null = null;

    /** Light-DOM `slot="header"` only — ignore built-in header fallback inside the shadow slot. */
    private hasCustomHeaderSlot(): boolean {
        return this.querySelector(':scope > [slot="header"]') !== null;
    }

    /** The latest press that began while another overlay was open above this dialog. */
    private pressBelowOverlay: Event | null = null;

    // Overlays close themselves from capture listeners on the document, which run before the press reaches this dialog,
    // so note on the window whether one was open.
    private handleWindowPointerDown = (event: Event): void => {
        this.pressBelowOverlay = isTopDismissible(this) ? null : event;
    };

    /** The latest Escape that belongs to a modal above this dialog, such as Craft 6's element picker. */
    private escapeAbove: Event | null = null;

    // That modal closes before the key reaches the document, so look for it on the window first.
    private handleWindowKeyDown = (event: KeyboardEvent): void => {
        this.escapeAbove = event.key === 'Escape' && isFromModalAbove(event, this) ? event : null;
    };

    /**
     * Whether a key was pressed in an open menu inside this dialog. The menu closes itself. It can come from another
     * plugin's older copy of Plugin Kit, which keeps a stack of its own, so `isTopDismissible()` doesn't know about it.
     */
    private isInOpenMenu(event: KeyboardEvent): boolean {
        const path = event.composedPath();

        return path.slice(0, Math.max(path.indexOf(this), 0)).some((node) => isDropdownMenu(node) && node.open);
    }

    private handleDocumentKeyDown = (event: KeyboardEvent): void => {
        // Craft modal owns Escape while we have yielded the top layer.
        if (this.yieldingToHostModal) {
            return;
        }

        if (event === this.escapeAbove) {
            return;
        }

        // Escape cancels a conversion while an input method is composing. Safari has already ended the composition by
        // now, so only the key code shows it there.
        if (event.isComposing || event.keyCode === 229) {
            return;
        }

        if (event.key === 'Escape' && this.open && isTopDismissible(this) && !this.isInOpenMenu(event)) {
            event.preventDefault();
            event.stopPropagation();
            void this.requestClose('escape');
        }
    };

    /** Pin modeless dialog to the viewport box it had under `showModal`. */
    private applyYieldPosition(box: { top: number; left: number; width: number; height: number }): void {
        const el = this.dialogElement;
        el.style.position = 'fixed';
        el.style.top = `${box.top}px`;
        el.style.left = `${box.left}px`;
        el.style.width = `${box.width}px`;
        el.style.height = `${box.height}px`;
        el.style.margin = '0';
        el.style.maxHeight = 'none';
        // Below typical Garnish.Modal z-index (≥100); keeps page chrome from covering us.
        el.style.zIndex = '99';
        el.toggleAttribute('data-yielding', true);
    }

    private clearYieldPosition(): void {
        const el = this.dialogElement;
        if (!el) {
            return;
        }

        el.style.position = '';
        el.style.top = '';
        el.style.left = '';
        el.style.width = '';
        el.style.height = '';
        el.style.margin = '';
        el.style.maxHeight = '';
        el.style.zIndex = '';
        el.removeAttribute('data-yielding');
        this.yieldBox = null;
    }

    /** Demote `showModal` → `show` so Craft Garnish can paint above (not inert/under). */
    private yieldToHostModal(): void {
        if (this.yieldingToHostModal || !this.open || !this.dialogElement?.open) {
            return;
        }

        // Capture centered modal box before leaving the top layer — `show()` is
        // in-flow and would otherwise jump to the host's layout position.
        const rect = this.dialogElement.getBoundingClientRect();
        this.yieldBox = {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
        };
        this.yieldingToHostModal = true;
        const active = deepActiveElement();
        const focus = active && rememberFocus(active);

        try {
            this.dialogElement.close();
            this.dialogElement.show();
            this.applyYieldPosition(this.yieldBox);

            // The lock only lets this dialog scroll, and Craft's modal is outside it.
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
    private keepFocus(...memories: (FocusMemory | null)[]): void {
        if (!memories.some((memory) => memory?.restore())) {
            this.dialogElement.focus({ preventScroll: true });
        }
    }

    private rememberYieldedFocus(focus: FocusMemory | null): void {
        this.yieldedFocus = focus && composedContains(this, focus.control) ? focus : null;

        // Typing can continue until Craft's modal takes focus, so remember the caret again as that happens.
        this.yieldedFocus?.control.addEventListener('blur', () => {
            if (focus && this.yieldedFocus === focus) {
                this.yieldedFocus = rememberFocus(focus.control);
            }
        }, { once: true });
    }

    /** What to focus when Craft's modal closes. Focus that's already back in the dialog comes first. */
    private returningFocus(): FocusMemory | null {
        const active = deepActiveElement();
        const yielded = this.yieldedFocus;

        if (!active || active === this.dialogElement || !composedContains(this, active)) {
            return yielded;
        }

        // Craft focuses the same control again without its caret, unless something was added to it meanwhile.
        return yielded?.control === active && yielded.isCurrent() ? yielded : rememberFocus(active);
    }

    /** Restore top-layer modal after Craft Garnish closes. */
    private restoreFromHostModal(): void {
        if (!this.yieldingToHostModal) {
            return;
        }

        this.yieldingToHostModal = false;
        this.clearYieldPosition();

        if (!this.open || !this.dialogElement) {
            return;
        }

        if (!this.disableScrollLock) {
            lockBodyScrolling(this);
        }

        // Craft runs a picker's selection callback before its modal fades out, so a dialog opened
        // from that callback is already modal when this one returns. The top layer follows the latest
        // `showModal()`, so those dialogs re-enter after this one to stay above it.
        const dialogsAbove = getDismissiblesAbove(this).filter((overlay): overlay is PkDialog => overlay instanceof PkDialog);
        const focused = dialogsAbove.length ? deepActiveElement() : null;
        const returning = this.returningFocus();
        const yielded = this.yieldedFocus;
        this.yieldedFocus = null;

        // A dialog above that hasn't returned yet loses its focus to this one, so note what Craft focused in it.
        dialogsAbove.filter((dialog) => dialog.yieldingToHostModal).forEach((dialog) => {
            dialog.yieldedFocus = dialog.returningFocus();
        });

        try {
            if (this.dialogElement.open) {
                this.dialogElement.close();
            }
            this.dialogElement.showModal();
        } catch {
            /* noop — next open cycle will recover */
        }

        dialogsAbove.forEach((dialog) => dialog.reenterTopLayer());

        // `showModal()` moves focus, so return it to the dialog the user was working in.
        if (focused?.isConnected && dialogsAbove.some((dialog) => composedContains(dialog, focused))) {
            focused.focus({ preventScroll: true });
        } else {
            this.keepFocus(returning, yielded);
        }
    }

    /** Re-enter the top layer above dialogs that returned to it after this one opened. */
    private reenterTopLayer(): void {
        if (!this.open || this.isClosing || this.yieldingToHostModal || !this.dialogElement?.matches(':modal')) {
            return;
        }

        try {
            this.dialogElement.close();
            this.dialogElement.showModal();
        } catch {
            /* noop — next open cycle will recover */
        }
    }

    private onHostModalPresenceChange = (hostModalOpen: boolean): void => {
        if (hostModalOpen) {
            this.yieldToHostModal();
        } else {
            this.restoreFromHostModal();
        }
    };

    override firstUpdated(): void {
        // Mount-with-open (React `{open && <Dialog open>}` / `<Dialog open>`) must
        // use show() so the enter animation runs. A bare showModal() here used to
        // open instantly, then updated()→show() no-op'd because dialogElement.open
        // was already true — page-settings (always mounted, open toggled) still
        // animated because it only went through show().
        if (this.open) {
            void this.show();
        }
    }

    override disconnectedCallback(): void {
        this.transitionId++;
        this.showing = false;
        this.isClosing = false;

        if (!this.disableScrollLock) {
            unlockBodyScrolling(this);
        }

        this.removeOpenListeners();
        super.disconnectedCallback();
    }

    override updated(changed: PropertyValues): void {
        super.updated(changed);

        if (!changed.has('open') || !this.hasUpdated) {
            return;
        }

        this.handleOpenChange();
    }

    /** `handleOpenChange` — declarative `open` drives show/close. */
    private handleOpenChange(): void {
        if (this.open && (!this.dialogElement.open || this.isClosing)) {
            void this.show();
        } else if (!this.open && this.dialogElement.open && !this.isClosing) {
            void this.requestClose('api');
        }
    }

    private showing = false;
    private isClosing = false;
    private transitionId = 0;

    /** Shows the dialog —  `show()`. */
    async show(_source: PkOverlaySource = 'api'): Promise<void> {
        if (this.showing || (this.dialogElement?.open && !this.isClosing)) {
            return;
        }

        // A reopened dialog supersedes the pending close, including its events and focus restore.
        const transitionId = ++this.transitionId;
        this.isClosing = false;
        this.showing = true;
        this.dialogElement.classList.remove('hide');

        try {
            const showEvent = new PkShowEvent();

            if (!this.dispatchEvent(showEvent)) {
                this.open = false;
                return;
            }

            // Read before this dialog joins the overlay stack, where a menu that opened it is still on top.
            if (!this.dialogElement.open) {
                this.previouslyFocused = [focusReturnTarget(), document.activeElement as HTMLElement | null];
            }
            this.addOpenListeners();
            this.open = true;
            if (!this.dialogElement.open) {
                this.dialogElement.showModal();
            }

            if (!this.disableScrollLock) {
                lockBodyScrolling(this);
            }

            requestAnimationFrame(() => {
                if (transitionId !== this.transitionId || !this.isConnected) {
                    return;
                }

                const elementToFocus = this.querySelector<HTMLElement>('[autofocus]');

                if (elementToFocus) {
                    const innerControl = elementToFocus.shadowRoot?.querySelector<HTMLElement>(
                        'input, textarea, select, button',
                    );

                    (innerControl ?? elementToFocus).focus({ preventScroll: true });
                    return;
                }

                this.dialogElement.focus({ preventScroll: true });
            });

            await animateWithClass(this.dialogElement, 'show');

            if (transitionId !== this.transitionId || !this.isConnected) {
                return;
            }

            this.dispatchEvent(new CustomEvent('pk-open-change', {
                detail: { open: true },
                bubbles: true,
                composed: true,
            }));
            this.dispatchEvent(new PkAfterShowEvent());
        } finally {
            if (transitionId === this.transitionId) {
                this.showing = false;
            }
        }
    }

    async hide(source: PkOverlaySource = 'unknown'): Promise<void> {
        await this.requestClose(source);
    }

    closeDialog(): void {
        void this.requestClose('close-button');
    }

    /** `requestClose()`. */
    async requestClose(source: PkOverlaySource | EventTarget = 'unknown'): Promise<void> {
        if (this.isClosing || !this.dialogElement?.open) {
            return;
        }

        const overlaySource: PkOverlaySource = typeof source === 'string'
            ? source
            : 'close-button';

        const hideEvent = new PkHideEvent(overlaySource);

        if (!this.dispatchEvent(hideEvent)) {
            this.open = true;
            await animateWithClass(this.dialogElement, 'pulse');
            return;
        }

        const transitionId = ++this.transitionId;
        this.isClosing = true;
        this.showing = false;
        this.open = false;
        this.dialogElement.classList.remove('show');
        this.removeOpenListeners();
        await animateWithClass(this.dialogElement, 'hide');

        if (transitionId !== this.transitionId || !this.isConnected) {
            return;
        }

        this.isClosing = false;
        this.dialogElement.close();

        if (!this.disableScrollLock) {
            unlockBodyScrolling(this);
        }

        const restoreFocus = this.previouslyFocused;
        this.previouslyFocused = [];

        window.setTimeout(() => {
            if (transitionId === this.transitionId && !this.open) {
                // An opener that was removed or disabled in the meantime can't take focus.
                restoreFocus.some((element) => {
                    element?.focus({ preventScroll: true });

                    return element?.matches(':focus-within');
                });
            }
        }, 0);

        this.dispatchEvent(new PkAfterHideEvent());
        this.dispatchEvent(new CustomEvent('pk-open-change', {
            detail: { open: false },
            bubbles: true,
            composed: true,
        }));
    }

    /** Recovery hook — clears hung modal state from overlay races. */
    forceOverlayReset(): void {
        this.transitionId++;
        this.showing = false;
        this.isClosing = false;
        this.open = false;
        this.yieldingToHostModal = false;
        this.clearYieldPosition();
        this.removeOpenListeners();

        if (this.dialogElement?.open) {
            try {
                this.dialogElement.close();
            } catch {
                /* noop */
            }
        }

        this.dialogElement?.classList.remove('hide', 'show', 'pulse');

        if (!this.disableScrollLock) {
            unlockBodyScrolling(this);
        }
    }

    private addOpenListeners(): void {
        document.addEventListener('keydown', this.handleDocumentKeyDown);
        window.addEventListener('keydown', this.handleWindowKeyDown, true);
        window.addEventListener('pointerdown', this.handleWindowPointerDown, true);
        registerDismissible(this);
        this.removeCraftLayer ??= getCraftHost()?.addDialogLayer?.(this);
        this.hostModalObserver?.disconnect();
        this.hostModalObserver = observeCraftHostModal(this.onHostModalPresenceChange, { ignoreExisting: true });
    }

    private removeOpenListeners(): void {
        document.removeEventListener('keydown', this.handleDocumentKeyDown);
        window.removeEventListener('keydown', this.handleWindowKeyDown, true);
        window.removeEventListener('pointerdown', this.handleWindowPointerDown, true);
        this.pressBelowOverlay = null;
        this.escapeAbove = null;
        unregisterDismissible(this);
        this.removeCraftLayer?.();
        this.removeCraftLayer = undefined;
        this.hostModalObserver?.disconnect();
        this.hostModalObserver = null;
        this.yieldingToHostModal = false;
        this.yieldedFocus = null;
        this.clearYieldPosition();
    }

    private handleDialogCancel = (event: Event): void => {
        event.preventDefault();

        if (!this.dialogElement.classList.contains('hide') && isTopDismissible(this)) {
            void this.requestClose('escape');
        }
    };

    private handleDialogClick = (event: Event): void => {
        const closeViaPath = event.composedPath().some(
            (node): node is Element =>
                node instanceof Element && node.matches('[data-dialog="close"], [data-dialog-close]'),
        );

        if (closeViaPath) {
            event.stopPropagation();
            void this.requestClose('close-button');
        }
    };

    private handleDialogPointerDown = async (event: Event): Promise<void> => {
        if (event.target !== this.dialogElement) {
            return;
        }

        // The press that closes a menu or list above this dialog doesn't also dismiss the dialog.
        if (event === this.pressBelowOverlay || !isTopDismissible(this)) {
            return;
        }

        if (!this.disablePointerDismissal) {
            void this.requestClose('pointer-dismiss');
            return;
        }

        await animateWithClass(this.dialogElement, 'pulse');
    };

    private syncHasTriggerAttribute(): void {
        // Drives :host(:not([data-has-trigger])) zero-footprint layout (see styles).
        this.toggleAttribute('data-has-trigger', Boolean(this.triggerElement));
    }

    private onTriggerSlotChange(event: Event): void {
        const slot = event.target as HTMLSlotElement;
        const [trigger] = slot.assignedElements({ flatten: true }) as HTMLElement[];

        if (this.triggerElement) {
            this.triggerElement.removeEventListener('click', this.onTriggerClick);
        }

        this.triggerElement = trigger ?? null;
        this.syncHasTriggerAttribute();

        if (this.triggerElement) {
            this.triggerElement.addEventListener('click', this.onTriggerClick);
        }
    }

    private onTriggerClick = (event: Event): void => {
        event.preventDefault();
        this.open = true;
    };

    /** Re-render when footer actions are added/removed so the footer is not shown empty. */
    private onFooterSlotChange = (): void => {
        this.requestUpdate();
    };

    override render() {
        const showBuiltInHeader = !this.hasCustomHeaderSlot()
            && !this.withoutHeader
            && Boolean(this.label);
        const padBody = showBuiltInHeader && !this.withoutBodyPadding;
        const hasFooter = this.querySelector(':scope > [slot="footer"]') !== null;

        return html`
            <slot name="trigger" @slotchange=${this.onTriggerSlotChange}></slot>
            <dialog
                part="panel"
                aria-label=${this.label || nothing}
                class=${classMap({
                    dialog: true,
                    open: this.open,
                    'dialog--wide': this.size === 'wide',
                })}
                tabindex="-1"
                @cancel=${this.handleDialogCancel}
                @click=${this.handleDialogClick}
                @pointerdown=${this.handleDialogPointerDown}
            >
                <slot name="header">
                    ${showBuiltInHeader
                        ? html`
                            <header part="header" class="header">
                                <h2 part="title" class="title">
                                    <slot name="label">${this.label}</slot>
                                </h2>
                                ${this.description
                                    ? html`
                                        <p part="description" class="description">
                                            <slot name="description">${this.description}</slot>
                                        </p>
                                    `
                                    : html`<slot name="description" hidden></slot>`}
                                <button type="button" class="close" data-dialog="close" aria-label="Close">
                                    <span class="close-icon" aria-hidden="true">${unsafeSVG(CLOSE_ICON)}</span>
                                </button>
                            </header>
                        `
                        : nothing}
                </slot>
                <div
                    part="body"
                    class=${classMap({
                        body: true,
                        'body--padded': padBody,
                    })}
                >
                    <slot></slot>
                </div>
                ${hasFooter
                    ? html`
                        <footer part="footer" class="footer">
                            <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
                        </footer>
                    `
                    : html`<slot name="footer" @slotchange=${this.onFooterSlotChange} hidden></slot>`}
            </dialog>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-dialog': PkDialog;
    }
}
