import { default as React } from 'react';
import { PkCodeBlock } from '@verbb/plugin-kit-web/components/code-block/pk-code-block.js';
/** React facade over `<pk-code-block>`. Behavior and styles live in the web component. */
export declare const PkCodeBlockElement: import('@lit/react').ReactWebComponent<PkCodeBlock, {
    onPkCopy: string;
    onPkCopyError: string;
}>;
export declare const CodeBlock: import('@lit/react').ReactWebComponent<PkCodeBlock, {
    onPkCopy: string;
    onPkCopyError: string;
}>;
export type CodeBlockProps = React.ComponentProps<typeof PkCodeBlockElement>;
//# sourceMappingURL=CodeBlock.d.ts.map