import { createPkComponent } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/avatar.js';

/** Vue facade over `<pk-avatar>`. Behavior and styles live in the web component. */
export const Avatar = createPkComponent({
    name: 'PkAvatar',
    tagName: 'pk-avatar',
});

export const PkAvatarElement = Avatar;

export type AvatarProps = {
    fullName?: string;
    initials?: string;
    userId?: number | null;
    photo?: string;
    icon?: string;
    size?: import('@verbb/plugin-kit-web/components/avatar/pk-avatar.js').PkAvatarSize;
} & Record<string, unknown>;
