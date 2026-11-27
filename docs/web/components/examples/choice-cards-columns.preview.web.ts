import '@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Columns',
    title: 'Choice cards in columns example',
    layout: 'stack',
    html: `
<pk-choice-cards label="Protect Control Panel" name="cpProtectionMode" value="password" columns="3">
  <pk-choice-card value="off">
    Off
    <span slot="description">Craft's login page is open to everyone.</span>
  </pk-choice-card>
  <pk-choice-card value="password">
    Password prompt
    <span slot="description">Visitors enter the site password first.</span>
  </pk-choice-card>
  <pk-choice-card value="allowedIpsOnly">
    Allowed IPs only
    <span slot="description">Everyone else gets a 404, signed-in users included.</span>
  </pk-choice-card>
</pk-choice-cards>
`.trim(),
});
