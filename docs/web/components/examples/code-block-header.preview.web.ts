import '@verbb/plugin-kit-web/components/code-block/pk-code-block.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Header and Maximum Height',
    title: 'A labelled response that scrolls',
    layout: 'stack',
    html: `
<pk-code-block language="json" label="Response" max-height="180px">
  {
    "total": 12,
    "queryTimeMs": 4,
    "results": [
      { "id": 2481, "score": 18.4, "title": "Priya Raman" },
      { "id": 2507, "score": 15.9, "title": "Tom Okafor" },
      { "id": 2533, "score": 12.2, "title": "Mei Lin Chau" }
    ],
    "facets": { "department": { "Engineering": 7, "Design": 5 } }
  }
</pk-code-block>
`.trim(),
});
