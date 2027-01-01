import { PropertyValues } from 'lit';
import { PkElement } from '../../base/pk-element.js';
import { PkOverlaySource } from '../../events/overlay-lifecycle.js';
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
export declare class PkDialog extends PkElement {
    static styles: import('lit').CSSResult;
    open: boolean;
    label: string;
    /** Optional subtitle under the title in the built-in header. */
    description: string;
    /** Maps to  `light-dismiss` (inverted). */
    disablePointerDismissal: boolean;
    withoutHeader: boolean;
    /**
     * Opt out of the default 1rem body padding applied when the built-in header is shown.
     * Use for flush layouts (sidebars, full-bleed pickers) that own their own inset.
     */
    withoutBodyPadding: boolean;
    /**
     * Skip document scroll lock while open. Useful for labs / rare cases where the
     * page should keep scrolling under the modal (native dialog still traps focus).
     */
    disableScrollLock: boolean;
    size: 'default' | 'wide';
    private dialogElement;
    private triggerElement;
    /** Focus targets for when this closes, best first. The page's own active element stands in for an opener that's gone. */
    private previouslyFocused;
    /** True while demoted from `showModal` so a Craft Garnish modal can stack above. */
    private yieldingToHostModal;
    /** The control that had focus in this dialog when it yielded. */
    private yieldedFocus;
    private hostModalObserver;
    /** Takes this dialog off Craft's keyboard layers. Without a layer, Craft gives Escape to whatever is behind the dialog. */
    private removeCraftLayer;
    /** Inline box captured before yield — cleared on restore. */
    private yieldBox;
    /** Light-DOM `slot="header"` only — ignore built-in header fallback inside the shadow slot. */
    private hasCustomHeaderSlot;
    /** The latest press that began while another overlay was open above this dialog. */
    private pressBelowOverlay;
    private handleWindowPointerDown;
    /** The latest Escape that belongs to a modal above this dialog, such as Craft 6's element picker. */
    private escapeAbove;
    private handleWindowKeyDown;
    /**
     * Whether a key was pressed in an open menu inside this dialog. The menu closes itself. It can come from another
     * plugin's older copy of Plugin Kit, which keeps a stack of its own, so `isTopDismissible()` doesn't know about it.
     */
    private isInOpenMenu;
    private handleDocumentKeyDown;
    /** Pin modeless dialog to the viewport box it had under `showModal`. */
    private applyYieldPosition;
    private clearYieldPosition;
    /** Demote `showModal` → `show` so Craft Garnish can paint above (not inert/under). */
    private yieldToHostModal;
    /**
     * `show()` and `showModal()` focus the first control, usually the close button, where the next Space or Enter
     * would close the dialog. The panel does nothing with those keys, so it takes focus when nothing else can.
     */
    private keepFocus;
    private rememberYieldedFocus;
    /** What to focus when Craft's modal closes. Focus that's already back in the dialog comes first. */
    private returningFocus;
    /** Restore top-layer modal after Craft Garnish closes. */
    private restoreFromHostModal;
    /** Re-enter the top layer above dialogs that returned to it after this one opened. */
    private reenterTopLayer;
    private onHostModalPresenceChange;
    firstUpdated(): void;
    disconnectedCallback(): void;
    updated(changed: PropertyValues): void;
    /** `handleOpenChange` — declarative `open` drives show/close. */
    private handleOpenChange;
    private showing;
    private isClosing;
    private transitionId;
    /** Shows the dialog —  `show()`. */
    show(_source?: PkOverlaySource): Promise<void>;
    hide(source?: PkOverlaySource): Promise<void>;
    closeDialog(): void;
    /** `requestClose()`. */
    requestClose(source?: PkOverlaySource | EventTarget): Promise<void>;
    /** Recovery hook — clears hung modal state from overlay races. */
    forceOverlayReset(): void;
    private addOpenListeners;
    private removeOpenListeners;
    private handleDialogCancel;
    private handleDialogClick;
    private handleDialogPointerDown;
    private syncHasTriggerAttribute;
    private onTriggerSlotChange;
    private onTriggerClick;
    /** Re-render when footer actions are added/removed so the footer is not shown empty. */
    private onFooterSlotChange;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-dialog': PkDialog;
    }
}
//# sourceMappingURL=pk-dialog.d.ts.map