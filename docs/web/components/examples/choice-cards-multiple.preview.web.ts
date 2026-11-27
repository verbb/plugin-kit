import '@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Multiple',
    title: 'Multiple choice cards example',
    layout: 'stack',
    html: `
<pk-choice-cards label="Finishes" instructions="Choose any that apply." name="finishes[]" value='["oak","walnut"]' columns="auto" multiple indicator="end">
  <pk-choice-card value="oak" media-position="top">
    <span slot="media" style="display:block;height:76px;border-radius:4px;background:linear-gradient(135deg,#d9b88a,#c49a64)"></span>
    Oak
    <span slot="description">Light, open grain.</span>
  </pk-choice-card>
  <pk-choice-card value="walnut" media-position="top">
    <span slot="media" style="display:block;height:76px;border-radius:4px;background:linear-gradient(135deg,#7a5536,#5a3c25)"></span>
    Walnut
    <span slot="description">Dark and even.</span>
  </pk-choice-card>
  <pk-choice-card value="ash" media-position="top">
    <span slot="media" style="display:block;height:76px;border-radius:4px;background:linear-gradient(135deg,#eadfca,#d8c7a6)"></span>
    Ash
    <span slot="description">Pale with a strong figure.</span>
  </pk-choice-card>
  <pk-choice-card value="black" media-position="top">
    <span slot="media" style="display:block;height:76px;border-radius:4px;background:linear-gradient(135deg,#3b3b3b,#1d1d1d)"></span>
    Black stain
    <span slot="description">Oak, stained through.</span>
  </pk-choice-card>
</pk-choice-cards>
`.trim(),
});
