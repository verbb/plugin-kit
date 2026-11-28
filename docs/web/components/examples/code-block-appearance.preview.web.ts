import '@verbb/plugin-kit-web/components/code-block/pk-code-block.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Light Appearance',
    title: 'One-line snippets, dark and light',
    layout: 'stack',
    html: `
<pk-code-block language="shell" code="php craft queue/listen --verbose"></pk-code-block>
<pk-code-block language="shell" appearance="light" code="php craft queue/listen --verbose"></pk-code-block>
<pk-code-block language="http" appearance="light" code="GET https://example.test/actions/compass/search/search?index=staff&amp;q=example"></pk-code-block>
`.trim(),
});
