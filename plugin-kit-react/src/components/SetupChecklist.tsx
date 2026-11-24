import React from 'react';
import {
    PkSetupChecklist,
    type PkSetupChecklistAppearance,
    type PkSetupChecklistHeadingLevel,
    type PkSetupChecklistPrimaryAction,
} from '@verbb/plugin-kit-web/components/setup-checklist/pk-setup-checklist.js';
import { PkSetupStep } from '@verbb/plugin-kit-web/components/setup-checklist/pk-setup-step.js';

import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';

/** React facade over `<pk-setup-checklist>`. Behaviour and styles live in the web component. */
export const PkSetupChecklistElement = createPluginKitComponent({
    tagName: 'pk-setup-checklist',
    elementClass: PkSetupChecklist,
    react: React,
});

/** React facade over `<pk-setup-step>`. */
export const PkSetupStepElement = createPluginKitComponent({
    tagName: 'pk-setup-step',
    elementClass: PkSetupStep,
    react: React,
    events: {
        onPkCopy: 'pk-copy',
        onPkCopyError: 'pk-copy-error',
    },
});

export const SetupChecklist = PkSetupChecklistElement;
export const SetupStep = PkSetupStepElement;
export type SetupChecklistProps = React.ComponentProps<typeof PkSetupChecklistElement>;
export type SetupStepProps = React.ComponentProps<typeof PkSetupStepElement>;
export type { PkSetupChecklistAppearance, PkSetupChecklistHeadingLevel, PkSetupChecklistPrimaryAction };
