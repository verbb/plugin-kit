import '@verbb/plugin-kit-web/components/wizard.js';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

export default defineWebPreview({
    label: 'Error step',
    title: 'A step that needs attention',
    html: `
<pk-wizard layout="rail" heading="New project" value="access" cancel-label="Cancel">
  <pk-wizard-step value="details" label="Details" summary="Website redesign · Due 12 March">
    <p style="margin: 0;">Name the project and set a due date.</p>
  </pk-wizard-step>
  <pk-wizard-step value="team" label="Team" state="error" summary="Choose at least one owner">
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
