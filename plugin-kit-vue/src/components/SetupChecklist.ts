import { createPkComponentFamily } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/setup-checklist.js';

/** Vue facades over `<pk-setup-checklist>` and `<pk-setup-step>`. Behaviour and styles live in the web components. */
const family = createPkComponentFamily({
    SetupChecklist: 'pk-setup-checklist',
    SetupStep: 'pk-setup-step',
});

export const SetupChecklist = family.SetupChecklist;
export const PkSetupChecklistElement = SetupChecklist;
export const SetupStep = family.SetupStep;
export const PkSetupStepElement = SetupStep;

export type SetupChecklistProps = Record<string, unknown>;
export type SetupStepProps = Record<string, unknown>;
