import '@verbb/plugin-kit-web/components/badge.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

const markup = `<div style="display:grid;gap:12px">
    <div style="display:flex;flex-wrap:wrap;gap:8px">
        <pk-badge variant="red" marker="dot" uppercase>2 failed to index</pk-badge>
        <pk-badge variant="green" marker="dot" uppercase>Up to date</pk-badge>
        <pk-badge variant="orange" marker="dot" uppercase>Deleted field</pk-badge>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
        <pk-badge variant="orange" marker="icon" icon="clock">2 waiting</pk-badge>
        <pk-badge variant="orange" marker="icon" icon="triangle-exclamation">Deleted field</pk-badge>
        <pk-badge variant="red" marker="icon" icon="triangle-exclamation">2 failed to index</pk-badge>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
        <pk-badge variant="blue">Beta</pk-badge>
        <pk-badge>12 entries</pk-badge>
        <pk-badge variant="purple">Templates only</pk-badge>
    </div>
</div>`;
export default defineWebPreview({
    label: 'Markers',
    title: 'Markers',
    layout: 'plain',
    code: markup,
    html: markup,
});
