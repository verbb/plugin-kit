import React from 'react';
import {
    PkBrowserFrame,
    type PkBrowserFrameDevice,
    type PkBrowserFrameDots,
} from '@verbb/plugin-kit-web/components/browser-frame/pk-browser-frame.js';

import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';

/** React facade over `<pk-browser-frame>`. Behaviour and styles live in the web component. */
export const PkBrowserFrameElement = createPluginKitComponent({
    tagName: 'pk-browser-frame',
    elementClass: PkBrowserFrame,
    react: React,
    events: {
        onPkChange: 'pk-change',
        onPkRefresh: 'pk-refresh',
        onLoad: 'load',
    },
});

export const BrowserFrame = PkBrowserFrameElement;
export type BrowserFrameProps = React.ComponentProps<typeof PkBrowserFrameElement>;
export type { PkBrowserFrameDevice, PkBrowserFrameDots };
