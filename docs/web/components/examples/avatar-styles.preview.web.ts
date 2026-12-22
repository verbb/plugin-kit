import '@verbb/plugin-kit-web/components/avatar.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23c9d8c5' d='M0 0h32v32H0z'/%3E%3Ccircle cx='16' cy='12.5' r='6' fill='%238d6b52'/%3E%3Cpath d='M4 32c1-8 6-11 12-11s11 3 12 11Z' fill='%233f5d73'/%3E%3C/svg%3E";
const markup = `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px">
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar full-name="Mia Chen" user-id="3" photo="${photo}"></pk-avatar>
        Photo
    </span>
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar full-name="Alex Morgan" user-id="12"></pk-avatar>
        Account
    </span>
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar full-name="Jordan Price"></pk-avatar>
        Guest
    </span>
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar icon="gear"></pk-avatar>
        API client
    </span>
</div>`;
export default defineWebPreview({
    label: 'Styles',
    title: 'Styles',
    layout: 'plain',
    code: markup,
    html: markup,
});
