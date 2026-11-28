import '@verbb/plugin-kit-web/components/badge.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

const markup = `<div style="display:grid;gap:12px">
    <div style="display:flex;flex-wrap:wrap;gap:8px">
        <pk-badge variant="green" marker="dot">Round</pk-badge>
        <pk-badge variant="orange" marker="icon" icon="clock">Round</pk-badge>
        <pk-badge variant="blue">Round</pk-badge>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
        <pk-badge variant="green" marker="dot" shape="square">Square</pk-badge>
        <pk-badge variant="orange" marker="icon" icon="clock" shape="square">Square</pk-badge>
        <pk-badge variant="blue" shape="square">Square</pk-badge>
    </div>
</div>`;
export default defineWebPreview({
    label: 'Shapes',
    title: 'Shapes',
    layout: 'plain',
    code: markup,
    html: markup,
});
