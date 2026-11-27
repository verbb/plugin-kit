import '@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Basic',
    title: 'Stacked choice cards example',
    layout: 'stack',
    html: `
<pk-choice-cards label="IP Mode" instructions="How allowed IP addresses combine with the password on protected pages." name="ipMode" value="bypass">
  <pk-choice-card value="bypass">
    Allowed IPs skip the password
    <span slot="description">Everyone else sees the login page.</span>
  </pk-choice-card>
  <pk-choice-card value="password">
    Allowed IPs also need the password
    <span slot="description">Everyone else gets a 404.</span>
  </pk-choice-card>
  <pk-choice-card value="only">
    Only allowed IPs
    <span slot="description">No password at all. Everyone else gets a 404.</span>
  </pk-choice-card>
</pk-choice-cards>
`.trim(),
});
