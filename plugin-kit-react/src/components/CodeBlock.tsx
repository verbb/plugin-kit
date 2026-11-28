import React from 'react';
import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';
import { PkCodeBlock } from '@verbb/plugin-kit-web/components/code-block/pk-code-block.js';

/** React facade over `<pk-code-block>`. Behavior and styles live in the web component. */
export const PkCodeBlockElement = createPluginKitComponent({
    tagName: 'pk-code-block',
    elementClass: PkCodeBlock,
    react: React,
    events: {
        onPkCopy: 'pk-copy',
        onPkCopyError: 'pk-copy-error',
    },
});

export const CodeBlock = PkCodeBlockElement;
export type CodeBlockProps = React.ComponentProps<typeof PkCodeBlockElement>;
