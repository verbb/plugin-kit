import '@verbb/plugin-kit-web/components/browser-frame.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Window dots',
    title: 'Neutral, colour and no window dots',
    html: `
<div style="display: grid; gap: 1rem;">
<pk-browser-frame url="example.com">
  <div style="padding: 1.5rem; display: grid; gap: 0.5rem;">
    <strong style="font-size: 1.25rem;">Page title</strong>
    <span>Your site’s content appears here.</span>
  </div>
</pk-browser-frame>
<pk-browser-frame url="example.com" dots="color">
  <div style="padding: 1.5rem; display: grid; gap: 0.5rem;">
    <strong style="font-size: 1.25rem;">Page title</strong>
    <span>Your site’s content appears here.</span>
  </div>
</pk-browser-frame>
<pk-browser-frame url="example.com" dots="none">
  <div style="padding: 1.5rem; display: grid; gap: 0.5rem;">
    <strong style="font-size: 1.25rem;">Page title</strong>
    <span>Your site’s content appears here.</span>
  </div>
</pk-browser-frame>
</div>
`.trim(),
});
