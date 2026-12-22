import React from 'react';
import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';
import { PkAvatar, type PkAvatarSize } from '@verbb/plugin-kit-web/components/avatar/pk-avatar.js';

/** React facade over `<pk-avatar>`. Behavior and styles live in the web component. */
export const PkAvatarElement = createPluginKitComponent({
    tagName: 'pk-avatar',
    elementClass: PkAvatar,
    react: React,
});

export const Avatar = PkAvatarElement;
export type AvatarProps = React.ComponentProps<typeof PkAvatarElement>;
export type { PkAvatarSize };
