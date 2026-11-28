import { createPkComponent } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/badge.js';

/** Vue facade over `<pk-badge>`. Behavior and styles live in the web component. */
export const Badge = createPkComponent({
    name: 'PkBadge',
    tagName: 'pk-badge',
});

export const PkBadgeElement = Badge;

export type BadgeProps = {
    variant?: import('@verbb/plugin-kit-web/components/badge/pk-badge.js').PkBadgeVariant;
    marker?: import('@verbb/plugin-kit-web/components/badge/pk-badge.js').PkBadgeMarker;
    icon?: string;
    shape?: import('@verbb/plugin-kit-web/components/badge/pk-badge.js').PkBadgeShape;
    uppercase?: boolean;
    href?: string;
    target?: string;
    rel?: string;
    button?: boolean;
} & Record<string, unknown>;
