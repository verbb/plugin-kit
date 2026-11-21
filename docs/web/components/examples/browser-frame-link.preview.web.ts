import '@verbb/plugin-kit-web/components/browser-frame.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Link and actions',
    title: 'An address that opens the page, with a Refresh button',
    html: `
<pk-browser-frame url="example.com/products/sample" href="https://example.com" refreshable>
  <div style="padding: 1.5rem; display: grid; gap: 0.5rem;">
    <strong style="font-size: 1.25rem;">Page title</strong>
    <span>Your site’s content appears here.</span>
  </div>
</pk-browser-frame>
`.trim(),
});
