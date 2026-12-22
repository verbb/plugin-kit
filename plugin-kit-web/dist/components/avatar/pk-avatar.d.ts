import { PropertyValues } from 'lit';
import { PkElement } from '../../base/pk-element.js';
import { PkAvatarSize } from './avatar-design.js';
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
export declare class PkAvatar extends PkElement {
    static shadowRootOptions: ShadowRootInit;
    static styles: import('lit').CSSResult;
    private readonly hasSlotController;
    /** The person's name, which gives their initials. */
    fullName: string;
    /** Initials to show in place of the ones from `fullName`, such as initials the server worked out. */
    initials: string;
    /**
     * The Craft user ID of someone with an account, which fills the avatar and picks its colour. Leave it out for
     * anyone without an account, including the inactive users Craft Commerce creates for guest customers.
     */
    userId: number | null;
    /** Photo URL. The initials show when there isn't one, or when it doesn't load. */
    photo: string;
    /** Registered icon name, for something that isn't a person. A custom `icon` slot takes precedence. */
    icon: string;
    /** Size in pixels: 20, 24, 32 or 48. */
    size: PkAvatarSize;
    private photoFailed;
    protected willUpdate(changed: PropertyValues<this>): void;
    private handlePhotoError;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-avatar': PkAvatar;
    }
}
//# sourceMappingURL=pk-avatar.d.ts.map