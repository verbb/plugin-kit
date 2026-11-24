// #region example
import { Button, StatePanel } from '@verbb/plugin-kit-react/components';

// The page layout sits straight on the control panel's page background, so the preview shows it on that grey.
export function StatePanelPageLayoutExample() {
    return (
        <div style={{ width: '100%', padding: '1.5rem', borderRadius: 5, background: 'var(--pk-color-gray-100)', boxSizing: 'border-box' }}>
            <StatePanel layout="page" heading="No reports yet">
                Reports you create appear here.
                <Button slot="actions" variant="primary">New Report</Button>
            </StatePanel>
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';

const preview: PreviewSourceDefinition = {
    label: 'Page layout',
    title: 'State panel page layout on the control panel background',
    language: 'tsx',
    source: true,
    render: () => <StatePanelPageLayoutExample />,
};

export default preview;
