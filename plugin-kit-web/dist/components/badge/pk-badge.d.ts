import { PkElement } from '../../base/pk-element.js';
import { PkStatusVariant } from '../status/pk-status.js';
export type PkBadgeVariant = PkStatusVariant;
export type PkBadgeMarker = 'none' | 'dot' | 'icon';
export type PkBadgeShape = 'round' | 'square';
/**
 * A short tinted label for a state, count or category, with an optional status dot or icon.
 * With `href` it renders a link, and with `button` a button.
 *
 * @slot - Badge text.
 * @slot icon - Custom icon for `marker="icon"`, used in place of `icon`.
 * @csspart base - Badge container: a span, link or button.
 * @csspart marker - Wrapper around the dot or icon.
 * @csspart label - Visible label.
 * @cssproperty --pk-badge-color - Text and icon colour override.
 * @cssproperty --pk-badge-background - Complete background override.
 * @cssproperty --pk-badge-neutral-tint - Base tint for gray badges; use white on dark selected surfaces.
 * @cssproperty --pk-badge-radius - Corner radius override for either shape.
 * @cssproperty --pk-badge-font-size - Label size. Defaults to 0.75rem, or 0.6875rem with `uppercase`.
 * @cssproperty --pk-badge-icon-size - Icon size for `marker="icon"`. Defaults to 0.75rem.
 *
 * @dependency pk-status - Dot for `marker="dot"`.
 * @dependency pk-icon - Icon for `marker="icon"`.
 */
export declare class PkBadge extends PkElement {
    static shadowRootOptions: ShadowRootInit;
    static styles: import('lit').CSSResult;
    private readonly hasSlotController;
    /** Status or named colour for the tint, text and dot. Unknown values use gray. */
    variant: PkBadgeVariant;
    /** Leading marker: a status dot in the variant's colour, an icon, or nothing. */
    marker: PkBadgeMarker;
    /** Registered icon name for `marker="icon"`. A custom `icon` slot takes precedence. */
    icon: string;
    /** `round` is a full capsule like Craft's status labels; `square` has small rounded corners. */
    shape: PkBadgeShape;
    /** Shows the label in uppercase, like Craft's status labels. The casing is visual only. */
    uppercase: boolean;
    /** Renders the badge as a link to this URL. */
    href?: string;
    /** Link `target` when `href` is set. */
    target?: string;
    /** Link `rel` when `href` is set. */
    rel?: string;
    /** Renders the badge as a button. Ignored when `href` is set. */
    button: boolean;
    private renderMarker;
    private renderContent;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-badge': PkBadge;
    }
}
//# sourceMappingURL=pk-badge.d.ts.map