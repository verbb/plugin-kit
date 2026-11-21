import { createPkComponent } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/browser-frame.js';

/** Vue facade over `<pk-browser-frame>`. Behaviour and styles live in the web component. */
export const BrowserFrame = createPkComponent({
    name: 'PkBrowserFrame',
    tagName: 'pk-browser-frame',
});

export const PkBrowserFrameElement = BrowserFrame;

export type BrowserFrameProps = Record<string, unknown>;
