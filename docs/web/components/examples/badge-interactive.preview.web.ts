import '@verbb/plugin-kit-web/components/badge.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

const markup = `<div style="display:flex;flex-wrap:wrap;gap:8px">
    <pk-badge variant="red" marker="dot" uppercase button>2 failed to index</pk-badge>
    <pk-badge variant="orange" marker="icon" icon="triangle-exclamation" href="#links-and-buttons">Deleted field</pk-badge>
</div>`;
export default defineWebPreview({
    label: 'Links and Buttons',
    title: 'Links and Buttons',
    layout: 'plain',
    code: markup,
    html: markup,
});
