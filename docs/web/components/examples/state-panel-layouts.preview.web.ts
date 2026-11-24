import '@verbb/plugin-kit-web/components/state-panel.js';
import '@verbb/plugin-kit-web/components/button.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

// The page layout sits straight on the control panel's page background, so the preview shows it on that grey.
export default defineWebPreview({
    label: 'Page layout',
    title: 'State panel page layout on the control panel background',
    html: `
<div style="width: 100%; padding: 1.5rem; border-radius: 5px; background: var(--pk-color-gray-100); box-sizing: border-box;">
  <pk-state-panel layout="page" heading="No reports yet">
    Reports you create appear here.
    <pk-button slot="actions" variant="primary">New Report</pk-button>
  </pk-state-panel>
</div>
`.trim(),
});
