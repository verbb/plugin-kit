import '@verbb/plugin-kit-web/components/button.js';
import '@verbb/plugin-kit-web/components/setup-checklist.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

// A Craft content pane on the control panel's grey page background, with the plain checklist inside it.
export default defineWebPreview({
    label: 'Inside a pane',
    title: 'Plain setup checklist inside a pane',
    html: `
<div style="width: 100%; padding: 1.5rem; border-radius: 5px; background: var(--pk-color-gray-100); box-sizing: border-box;">
  <div style="padding: 24px; border-radius: 5px; background: #fff; box-shadow: 0 0 0 1px rgb(31 41 51 / 10%), 0 2px 12px -4px rgb(31 41 51 / 10%);">
    <pk-setup-checklist heading="Sending Checklist" appearance="plain" style="--pk-setup-checklist-padding: 24px;">
      <span slot="intro">Each step ticks itself off from your saved settings.</span>
      <pk-setup-step heading="Choose who issues come from" done>
        Issues are sent from news@example.com.
        <a slot="change" href="#">Change</a>
      </pk-setup-step>
      <pk-setup-step heading="Connect an email service">
        Add the service's keys, so you can send a test issue to yourself first.
        <pk-button slot="action" size="sm">Connect a service</pk-button>
      </pk-setup-step>
      <pk-setup-step heading="Check the confirmation email">
        New subscribers get it before they're added to a list.
        <pk-button slot="action" size="sm">Preview the email</pk-button>
      </pk-setup-step>
    </pk-setup-checklist>
  </div>
</div>
`.trim(),
});
