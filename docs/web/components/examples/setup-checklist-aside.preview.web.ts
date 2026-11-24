import '@verbb/plugin-kit-web/components/button.js';
import '@verbb/plugin-kit-web/components/setup-checklist.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

// The checklist sits on the control panel's page background, so the preview shows it on that grey.
export default defineWebPreview({
    label: 'With an aside',
    title: 'Setup checklist with an aside',
    html: `
<div style="width: 100%; padding: 1.5rem; border-radius: 5px; background: var(--pk-color-gray-100); box-sizing: border-box;">
  <pk-setup-checklist heading="Start Sending Newsletters">
    <span slot="intro">Subscribers and sent issues will show here. Each step ticks itself off once it's done.</span>
    <pk-setup-step heading="Create a mailing list" done>
      Name the list and choose what subscribers sign up for.
    </pk-setup-step>
    <pk-setup-step heading="Connect an email service" done>
      The service that delivers each issue to your subscribers.
    </pk-setup-step>
    <pk-setup-step heading="Add the signup form to your site">
      Put the form on any page where visitors should be able to subscribe.
      <pk-button slot="action" size="sm">Get the form</pk-button>
    </pk-setup-step>
    <pk-setup-step heading="Send your first issue">
      Write an issue and send it to the list. Issues show here from the first one.
    </pk-setup-step>
    <div slot="aside">
      <h2 style="margin: 0 0 0.75rem; font-size: 1rem;">Good to know</h2>
      <ul style="margin: 0; padding-inline-start: 1.125rem; font-size: 13px; color: var(--pk-color-gray-500);">
        <li>New subscribers confirm by email before they're added.</li>
        <li>Every issue can be previewed and test-sent before it goes out.</li>
      </ul>
    </div>
  </pk-setup-checklist>
</div>
`.trim(),
});
