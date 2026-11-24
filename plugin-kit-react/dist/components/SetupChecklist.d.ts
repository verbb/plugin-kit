import { default as React } from 'react';
import { PkSetupChecklist, PkSetupChecklistAppearance, PkSetupChecklistHeadingLevel, PkSetupChecklistPrimaryAction } from '@verbb/plugin-kit-web/components/setup-checklist/pk-setup-checklist.js';
import { PkSetupStep } from '@verbb/plugin-kit-web/components/setup-checklist/pk-setup-step.js';
/** React facade over `<pk-setup-checklist>`. Behaviour and styles live in the web component. */
export declare const PkSetupChecklistElement: import('@lit/react').ReactWebComponent<PkSetupChecklist, {}>;
/** React facade over `<pk-setup-step>`. */
export declare const PkSetupStepElement: import('@lit/react').ReactWebComponent<PkSetupStep, {
    onPkCopy: string;
    onPkCopyError: string;
}>;
export declare const SetupChecklist: import('@lit/react').ReactWebComponent<PkSetupChecklist, {}>;
export declare const SetupStep: import('@lit/react').ReactWebComponent<PkSetupStep, {
    onPkCopy: string;
    onPkCopyError: string;
}>;
export type SetupChecklistProps = React.ComponentProps<typeof PkSetupChecklistElement>;
export type SetupStepProps = React.ComponentProps<typeof PkSetupStepElement>;
export type { PkSetupChecklistAppearance, PkSetupChecklistHeadingLevel, PkSetupChecklistPrimaryAction };
//# sourceMappingURL=SetupChecklist.d.ts.map