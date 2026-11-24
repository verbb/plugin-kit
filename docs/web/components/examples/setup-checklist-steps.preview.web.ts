import '@verbb/plugin-kit-web/components/button.js';
import '@verbb/plugin-kit-web/components/setup-checklist.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

// The checklist sits on the control panel's page background, so the preview shows it on that grey.
export default defineWebPreview({
    label: 'Snippets and changes',
    title: 'Setup steps with a snippet and a change link',
    html: `
<div style="width: 100%; padding: 1.5rem; border-radius: 5px; background: var(--pk-color-gray-100); box-sizing: border-box;">
  <pk-setup-checklist heading="Start Sending Newsletters">
    <span slot="intro">Subscribers and sent issues will show here. Each step ticks itself off once it's done.</span>
    <pk-setup-step heading="Create a mailing list" done>
      Your list is called Monthly Updates.
      <a slot="change" href="#">Change</a>
    </pk-setup-step>
    <pk-setup-step heading="Add the signup form to your site" snippet="{{ craft.myPlugin.signupForm() }}">
      Paste it into any template where visitors should be able to subscribe.
    </pk-setup-step>
    <pk-setup-step heading="Send your first issue">
      Write an issue and send it to the list. Issues show here from the first one.
    </pk-setup-step>
  </pk-setup-checklist>
</div>
`.trim(),
});
