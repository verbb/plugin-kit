import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from '../../decorators.js';

import { PkElement } from '../../base/pk-element.js';
import { HasSlotController } from '../../internal/has-slot.js';
import '../icon/pk-icon.js';
import { avatarColorIndex, avatarInitials, type PkAvatarSize } from './avatar-design.js';
import { pkAvatarStyles } from './pk-avatar.styles.js';

export type { PkAvatarSize };

/**
 * A person's photo or initials in a circle. Filled initials are someone with an account, in a colour that's theirs
 * on every screen, and outlined initials are someone without one, such as a guest. An icon stands for something
 * that isn't a person.
 *
 * It's decorative and hidden from assistive technology, so always show the person's name beside it.
 *
 * @slot icon - Custom icon, used in place of `icon`.
 * @csspart base - The circle.
 * @csspart photo - The photo, when it's shown.
 *
 * @dependency pk-icon - Icon for `icon`.
 */
@customElement('pk-avatar')
export class PkAvatar extends PkElement {
    static override shadowRootOptions: ShadowRootInit = {
        mode: 'open',
        delegatesFocus: false,
    };

    static override styles = pkAvatarStyles;

    private readonly hasSlotController = new HasSlotController(this, 'icon');

    /** The person's name, which gives their initials. */
    @property({ attribute: 'full-name' })
    fullName = '';

    /** Initials to show in place of the ones from `fullName`, such as initials the server worked out. */
    @property()
    initials = '';

    /**
     * The Craft user ID of someone with an account, which fills the avatar and picks its colour. Leave it out for
     * anyone without an account, including the inactive users Craft Commerce creates for guest customers.
     */
    @property({ type: Number, attribute: 'user-id' })
    userId: number | null = null;

    /** Photo URL. The initials show when there isn't one, or when it doesn't load. */
    @property()
    photo = '';

    /** Registered icon name, for something that isn't a person. A custom `icon` slot takes precedence. */
    @property()
    icon = '';

    /** Size in pixels: 20, 24, 32 or 48. */
    @property({ type: Number, reflect: true })
    size: PkAvatarSize = 32;

    @state()
    private photoFailed = false;

    protected override willUpdate(changed: PropertyValues<this>): void {
        // Table rows reuse the element for another person, whose photo may load.
        if (changed.has('photo')) {
            this.photoFailed = false;
        }
    }

    private handlePhotoError = (): void => {
        this.photoFailed = true;
    };

    override render() {
        const hasIcon = Boolean(this.icon) || this.hasSlotController.test('icon');
        // The slot stays rendered while empty so an icon added later is still detected.
        const icon = html`<slot name="icon">${this.icon ? html`<pk-icon .icon=${this.icon}></pk-icon>` : nothing}</slot>`;

        if (hasIcon) {
            return html`<span part="base" class="base" data-style="icon" aria-hidden="true">${icon}</span>`;
        }

        if (this.photo && !this.photoFailed) {
            return html`<span part="base" class="base" data-style="photo" aria-hidden="true">
                <img part="photo" src=${this.photo} alt="" @error=${this.handlePhotoError} />${icon}
            </span>`;
        }

        const color = avatarColorIndex(this.userId);

        return html`<span
            part="base"
            class="base"
            data-style=${color === null ? 'outlined' : 'filled'}
            data-color=${color ?? nothing}
            aria-hidden="true"
        >${this.initials || avatarInitials(this.fullName)}${icon}</span>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-avatar': PkAvatar;
    }
}
