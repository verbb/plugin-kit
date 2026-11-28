import { createPkComponent } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/code-block.js';

/** Vue facade over `<pk-code-block>`. Behavior and styles live in the web component. */
export const CodeBlock = createPkComponent({
    name: 'PkCodeBlock',
    tagName: 'pk-code-block',
});

export const PkCodeBlockElement = CodeBlock;

export type CodeBlockProps = Record<string, unknown>;
