import '@verbb/plugin-kit-web/components/wizard.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Compact',
    title: 'Compact wizard layout',
    html: `
<pk-wizard layout="compact" heading="New Project" value="team" cancel-label="Cancel">
  <pk-wizard-step value="details" label="Details" summary="Website redesign · Due 12 March">
    <p style="margin: 0;">Name the project and set a due date.</p>
  </pk-wizard-step>
  <pk-wizard-step value="team" label="Team" summary="4 people · 1 owner">
    <p style="margin: 0;">Choose who works on the project.</p>
  </pk-wizard-step>
  <pk-wizard-step value="access" label="Permissions" summary="Team only">
    <p style="margin: 0;">Decide who can see the project.</p>
  </pk-wizard-step>
  <pk-wizard-step value="review" label="Review" next-label="Create Project">
    <p style="margin: 0;">Check everything before creating the project.</p>
  </pk-wizard-step>
</pk-wizard>
`.trim(),
});
