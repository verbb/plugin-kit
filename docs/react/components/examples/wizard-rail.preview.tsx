// #region example
import { Wizard, WizardStep } from '@verbb/plugin-kit-react/components';
import { useState } from 'react';

export function WizardRailExample() {
    const [step, setStep] = useState('team');

    return (
        <Wizard
            layout="rail"
            value={step}
            cancelLabel="Cancel"
            onPkStepChange={(event) => setStep(event.detail.to)}
        >
            <WizardStep value="details" label="Details" summary="Website redesign · Due 12 March">
                Name the project and set a due date.
            </WizardStep>
            <WizardStep value="team" label="Team" summary="4 people · 1 owner">
                Choose who works on the project.
            </WizardStep>
            <WizardStep value="review" label="Review" nextLabel="Create Project">
                Check everything before creating the project.
            </WizardStep>
        </Wizard>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';

const preview: PreviewSourceDefinition = {
    label: 'Rail',
    title: 'Rail wizard layout',
    language: 'tsx',
    source: true,
    render: () => <WizardRailExample />,
};

export default preview;
