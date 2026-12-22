/** Vue facade over `<pk-avatar>`. Behavior and styles live in the web component. */
export declare const Avatar: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const PkAvatarElement: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export type AvatarProps = {
    fullName?: string;
    initials?: string;
    userId?: number | null;
    photo?: string;
    icon?: string;
    size?: import('@verbb/plugin-kit-web/components/avatar/pk-avatar.js').PkAvatarSize;
} & Record<string, unknown>;
//# sourceMappingURL=Avatar.d.ts.map