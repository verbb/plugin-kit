import { html, nothing } from 'lit';
import { customElement, property } from '../../decorators.js';

import { PkElement } from '../../base/pk-element.js';
import { HasSlotController } from '../../internal/has-slot.js';
import '../icon/pk-icon.js';
import '../status/pk-status.js';
import type { PkStatusVariant } from '../status/pk-status.js';
import { isKnownStatus, resolveStatusTone } from '../status/status-tones.js';
import { pkBadgeStyles } from './pk-badge.styles.js';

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
@customElement('pk-badge')
export class PkBadge extends PkElement {
    static override shadowRootOptions: ShadowRootInit = {
        mode: 'open',
        delegatesFocus: true,
    };

    static override styles = pkBadgeStyles;

    private readonly hasSlotController = new HasSlotController(this, 'icon');

    /** Status or named colour for the tint, text and dot. Unknown values use gray. */
    @property({ reflect: true })
    variant: PkBadgeVariant = 'gray';

    /** Leading marker: a status dot in the variant's colour, an icon, or nothing. */
    @property({ reflect: true })
    marker: PkBadgeMarker = 'none';

    /** Registered icon name for `marker="icon"`. A custom `icon` slot takes precedence. */
    @property()
    icon = '';

    /** `round` is a full capsule like Craft's status labels; `square` has small rounded corners. */
    @property({ reflect: true })
    shape: PkBadgeShape = 'round';

    /** Shows the label in uppercase, like Craft's status labels. The casing is visual only. */
    @property({ type: Boolean, reflect: true })
    uppercase = false;

    /** Renders the badge as a link to this URL. */
    @property()
    href?: string;

    /** Link `target` when `href` is set. */
    @property()
    target?: string;

    /** Link `rel` when `href` is set. */
    @property()
    rel?: string;

    /** Renders the badge as a button. Ignored when `href` is set. */
    @property({ type: Boolean, reflect: true })
    button = false;

    private renderMarker() {
        if (this.marker === 'dot') {
            const status = isKnownStatus(this.variant) ? this.variant : 'gray';

            return html`<span part="marker" class="marker" aria-hidden="true">
                <pk-status .status=${status}></pk-status>
            </span>`;
        }

        if (this.marker === 'icon') {
            // The slot stays rendered while empty so icon content added later is still detected.
            const empty = !this.icon && !this.hasSlotController.test('icon');

            return html`<span part="marker" class="marker" aria-hidden="true" ?hidden=${empty}>
                <slot name="icon">${this.icon ? html`<pk-icon .icon=${this.icon}></pk-icon>` : nothing}</slot>
            </span>`;
        }

        return nothing;
    }

    private renderContent() {
        return html`${this.renderMarker()}<span part="label" class="label"><slot></slot></span>`;
    }

    override render() {
        const tone = resolveStatusTone(this.variant);

        if (this.href) {
            return html`<a
                part="base"
                class="base"
                data-tone=${tone}
                data-indicator=${this.variant}
                href=${this.href}
                target=${this.target ?? nothing}
                rel=${this.rel ?? nothing}
            >${this.renderContent()}</a>`;
        }

        if (this.button) {
            return html`<button
                part="base"
                class="base"
                type="button"
                data-tone=${tone}
                data-indicator=${this.variant}
            >${this.renderContent()}</button>`;
        }

        return html`<span
            part="base"
            class="base"
            data-tone=${tone}
            data-indicator=${this.variant}
        >${this.renderContent()}</span>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-badge': PkBadge;
    }
}
