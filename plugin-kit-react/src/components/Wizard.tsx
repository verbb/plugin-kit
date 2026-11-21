import React from 'react';
import { PkWizardStep } from '@verbb/plugin-kit-web/components/wizard/pk-wizard-step.js';
import {
    PkWizard,
    type PkWizardHeadingLevel,
    type PkWizardLayout,
    type PkWizardNavigation,
} from '@verbb/plugin-kit-web/components/wizard/pk-wizard.js';

import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';

/** React facade over `<pk-wizard>`. Behaviour and styles live in the web component. */
export const PkWizardElement = createPluginKitComponent({
    tagName: 'pk-wizard',
    elementClass: PkWizard,
    react: React,
    events: {
        onPkStepChange: 'pk-step-change',
        onPkWizardFinish: 'pk-wizard-finish',
        onPkWizardCancel: 'pk-wizard-cancel',
    },
});

/** React facade over `<pk-wizard-step>`. */
export const PkWizardStepElement = createPluginKitComponent({
    tagName: 'pk-wizard-step',
    elementClass: PkWizardStep,
    react: React,
});

export const Wizard = PkWizardElement;
export const WizardStep = PkWizardStepElement;
export type WizardProps = React.ComponentProps<typeof PkWizardElement>;
export type WizardStepProps = React.ComponentProps<typeof PkWizardStepElement>;
export type { PkWizardHeadingLevel, PkWizardLayout, PkWizardNavigation };
