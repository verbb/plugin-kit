import '@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Compact',
    title: 'Compact choice cards example',
    layout: 'stack',
    html: `
<pk-choice-cards label="Keep History For" name="retention" value="1y" columns="auto" size="sm">
  <pk-choice-card value="90d">90 days<span slot="description">Busy sites</span></pk-choice-card>
  <pk-choice-card value="6m">6 months</pk-choice-card>
  <pk-choice-card value="1y">1 year<span slot="description">Default</span></pk-choice-card>
  <pk-choice-card value="2y">2 years</pk-choice-card>
  <pk-choice-card value="forever">Forever</pk-choice-card>
  <pk-choice-card value="custom">Custom</pk-choice-card>
</pk-choice-cards>
`.trim(),
});
