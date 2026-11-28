import '@verbb/plugin-kit-web/components/badge.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

const markup = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(7rem,1fr));gap:12px;justify-items:start">
    <pk-badge variant="green" marker="dot">Green</pk-badge>
    <pk-badge variant="orange" marker="dot">Orange</pk-badge>
    <pk-badge variant="red" marker="dot">Red</pk-badge>
    <pk-badge variant="blue" marker="dot">Blue</pk-badge>
    <pk-badge variant="gray" marker="dot">Gray</pk-badge>
    <pk-badge variant="amber" marker="dot">Amber</pk-badge>
    <pk-badge variant="yellow" marker="dot">Yellow</pk-badge>
    <pk-badge variant="lime" marker="dot">Lime</pk-badge>
    <pk-badge variant="emerald" marker="dot">Emerald</pk-badge>
    <pk-badge variant="teal" marker="dot">Teal</pk-badge>
    <pk-badge variant="cyan" marker="dot">Cyan</pk-badge>
    <pk-badge variant="sky" marker="dot">Sky</pk-badge>
    <pk-badge variant="indigo" marker="dot">Indigo</pk-badge>
    <pk-badge variant="violet" marker="dot">Violet</pk-badge>
    <pk-badge variant="purple" marker="dot">Purple</pk-badge>
    <pk-badge variant="fuchsia" marker="dot">Fuchsia</pk-badge>
    <pk-badge variant="pink" marker="dot">Pink</pk-badge>
    <pk-badge variant="rose" marker="dot">Rose</pk-badge>
    <pk-badge variant="white" marker="dot">White</pk-badge>
    <pk-badge variant="black" marker="dot">Black</pk-badge>
</div>`;
export default defineWebPreview({
    label: 'Colours',
    title: 'Colours',
    layout: 'plain',
    code: markup,
    html: markup,
});
