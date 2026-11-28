import React from 'react';
import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';
import {
    PkBadge,
    type PkBadgeMarker,
    type PkBadgeShape,
    type PkBadgeVariant,
} from '@verbb/plugin-kit-web/components/badge/pk-badge.js';

/** React facade over `<pk-badge>`. Behavior and styles live in the web component. */
export const PkBadgeElement = createPluginKitComponent({
    tagName: 'pk-badge',
    elementClass: PkBadge,
    react: React,
});

export const Badge = PkBadgeElement;
export type BadgeProps = React.ComponentProps<typeof PkBadgeElement>;
export type { PkBadgeMarker, PkBadgeShape, PkBadgeVariant };
