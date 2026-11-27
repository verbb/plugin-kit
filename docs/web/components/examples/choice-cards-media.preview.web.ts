import '@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js';
import '@verbb/plugin-kit-web/components/status-label/pk-status-label.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Media and Badges',
    title: 'Choice cards with media and badges example',
    layout: 'stack',
    html: `
<pk-choice-cards label="Search Provider" name="provider" value="algolia" columns="auto" indicator="none" style="--pk-choice-cards-min-width: 220px">
  <pk-choice-card value="craft">
    <span slot="media" style="display:grid;place-items:center;width:34px;height:34px;border-radius:5px;background:#e12d39;color:#fff;font-weight:700">C</span>
    Craft search
    <span slot="description">Uses Craft's own search index. Nothing to set up.</span>
  </pk-choice-card>
  <pk-choice-card value="algolia">
    <span slot="media" style="display:grid;place-items:center;width:34px;height:34px;border-radius:5px;background:#3b5bdb;color:#fff;font-weight:700">A</span>
    Algolia
    <pk-status-label slot="badge" status="green">In use</pk-status-label>
    <span slot="description">Hosted search with typo tolerance and analytics.</span>
  </pk-choice-card>
  <pk-choice-card value="meilisearch">
    <span slot="media" style="display:grid;place-items:center;width:34px;height:34px;border-radius:5px;background:#ff5caa;color:#fff;font-weight:700">M</span>
    Meilisearch
    <pk-status-label slot="badge" status="blue">Recommended</pk-status-label>
    <span slot="description">Open source, self-hosted or cloud.</span>
  </pk-choice-card>
  <pk-choice-card value="typesense" disabled disabled-reason="Needs PHP 8.3 or later.">
    <span slot="media" style="display:grid;place-items:center;width:34px;height:34px;border-radius:5px;background:#0c7c59;color:#fff;font-weight:700">T</span>
    Typesense
    <span slot="description">Open source, needs an API key and host.</span>
  </pk-choice-card>
</pk-choice-cards>
`.trim(),
});
