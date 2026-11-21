import { default as React } from 'react';
import { PkBrowserFrame, PkBrowserFrameDevice, PkBrowserFrameDots } from '@verbb/plugin-kit-web/components/browser-frame/pk-browser-frame.js';
/** React facade over `<pk-browser-frame>`. Behaviour and styles live in the web component. */
export declare const PkBrowserFrameElement: import('@lit/react').ReactWebComponent<PkBrowserFrame, {
    onPkChange: string;
    onPkRefresh: string;
    onLoad: string;
}>;
export declare const BrowserFrame: import('@lit/react').ReactWebComponent<PkBrowserFrame, {
    onPkChange: string;
    onPkRefresh: string;
    onLoad: string;
}>;
export type BrowserFrameProps = React.ComponentProps<typeof PkBrowserFrameElement>;
export type { PkBrowserFrameDevice, PkBrowserFrameDots };
//# sourceMappingURL=BrowserFrame.d.ts.map