import { default as React } from 'react';
import { PkWizardStep } from '@verbb/plugin-kit-web/components/wizard/pk-wizard-step.js';
import { PkWizard, PkWizardHeadingLevel, PkWizardLayout, PkWizardNavigation } from '@verbb/plugin-kit-web/components/wizard/pk-wizard.js';
/** React facade over `<pk-wizard>`. Behaviour and styles live in the web component. */
export declare const PkWizardElement: import('@lit/react').ReactWebComponent<PkWizard, {
    onPkStepChange: string;
    onPkWizardFinish: string;
    onPkWizardCancel: string;
}>;
/** React facade over `<pk-wizard-step>`. */
export declare const PkWizardStepElement: import('@lit/react').ReactWebComponent<PkWizardStep, {}>;
export declare const Wizard: import('@lit/react').ReactWebComponent<PkWizard, {
    onPkStepChange: string;
    onPkWizardFinish: string;
    onPkWizardCancel: string;
}>;
export declare const WizardStep: import('@lit/react').ReactWebComponent<PkWizardStep, {}>;
export type WizardProps = React.ComponentProps<typeof PkWizardElement>;
export type WizardStepProps = React.ComponentProps<typeof PkWizardStepElement>;
export type { PkWizardHeadingLevel, PkWizardLayout, PkWizardNavigation };
//# sourceMappingURL=Wizard.d.ts.map