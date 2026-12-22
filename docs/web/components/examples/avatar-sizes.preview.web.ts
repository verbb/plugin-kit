import '@verbb/plugin-kit-web/components/avatar.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

const markup = `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px">
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar size="20" full-name="Mia Chen" user-id="3"></pk-avatar>
        20px
    </span>
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar size="24" full-name="Sam Lee" user-id="7"></pk-avatar>
        24px
    </span>
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar size="32" full-name="Alex Morgan" user-id="12"></pk-avatar>
        32px
    </span>
    <span style="display:inline-flex;align-items:center;gap:8px">
        <pk-avatar size="48" full-name="Jordan Price"></pk-avatar>
        48px
    </span>
</div>`;
export default defineWebPreview({
    label: 'Sizes',
    title: 'Sizes',
    layout: 'plain',
    code: markup,
    html: markup,
});
