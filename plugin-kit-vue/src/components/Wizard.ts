import { createPkComponentFamily } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/wizard.js';

/** Vue facades over `<pk-wizard>` and `<pk-wizard-step>`. Behaviour and styles live in the web components. */
const family = createPkComponentFamily({
    Wizard: 'pk-wizard',
    WizardStep: 'pk-wizard-step',
});

export const Wizard = family.Wizard;
export const PkWizardElement = Wizard;
export const WizardStep = family.WizardStep;
export const PkWizardStepElement = WizardStep;

export type WizardProps = Record<string, unknown>;
export type WizardStepProps = Record<string, unknown>;
