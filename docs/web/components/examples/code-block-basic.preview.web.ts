import '@verbb/plugin-kit-web/components/code-block/pk-code-block.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Basic Usage',
    title: 'Generated Twig with a copy button',
    layout: 'stack',
    html: `
<pk-code-block language="twig">
  {% set results = craft.compass.search('staff', craft.app.request.getQueryParam('q') ?? '', {
      facets: ['department', 'type'],
      hydrate: true,
  }) %}
</pk-code-block>
`.trim(),
});
