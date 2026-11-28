import '@verbb/plugin-kit-web/components/code-block/pk-code-block.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Long Lines',
    title: 'Scrolling and wrapped in a narrow panel',
    layout: 'stack',
    html: `
<div style="display:grid;gap:12px;max-width:380px">
  <pk-code-block language="twig">
    {% set results = craft.compass.search('staff', craft.app.request.getQueryParam('q') ?? '', {
        filters: { department: ['Engineering', 'Design'] },
    }) %}
  </pk-code-block>
  <pk-code-block language="twig" wrap>
    {% set results = craft.compass.search('staff', craft.app.request.getQueryParam('q') ?? '', {
        filters: { department: ['Engineering', 'Design'] },
    }) %}
  </pk-code-block>
</div>
`.trim(),
});
