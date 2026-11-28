/** Vue facade over `<pk-badge>`. Behavior and styles live in the web component. */
export declare const Badge: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const PkBadgeElement: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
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
//# sourceMappingURL=Badge.d.ts.map