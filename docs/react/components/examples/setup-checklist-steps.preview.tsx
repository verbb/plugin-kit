// #region example
import { Button, SetupChecklist, SetupStep } from '@verbb/plugin-kit-react/components';

export function SetupChecklistExample() {
    // The checklist sits on the control panel's page background, so the preview shows it on that grey.
    return (
        <div style={{ width: '100%', padding: '1.5rem', borderRadius: 5, background: 'var(--pk-color-gray-100)', boxSizing: 'border-box' }}>
            <SetupChecklist heading="Start Sending Newsletters">
                <span slot="intro">Subscribers and sent issues will show here. Each step ticks itself off once it's done.</span>
                <SetupStep heading="Create a mailing list" done>
                    Name the list and choose what subscribers sign up for.
                </SetupStep>
                <SetupStep heading="Add the signup form to your site" snippet="{{ craft.myPlugin.signupForm() }}">
                    Paste it into any template where visitors should be able to subscribe.
                </SetupStep>
                <SetupStep heading="Send your first issue">
                    Write an issue and send it to the list. Issues show here from the first one.
                    <Button slot="action" size="sm">Write an issue</Button>
                </SetupStep>
            </SetupChecklist>
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';

const preview: PreviewSourceDefinition = {
    label: 'Setup checklist',
    title: 'Setup checklist',
    language: 'tsx',
    source: true,
    render: () => <SetupChecklistExample />,
};

export default preview;
