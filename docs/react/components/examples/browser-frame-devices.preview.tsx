// #region example
import { BrowserFrame } from '@verbb/plugin-kit-react/components';

export function BrowserFrameDevicesExample() {
    return (
        <BrowserFrame url="example.com/products/sample" dots="color" devices>
            <div style={{ padding: '1.5rem', display: 'grid', gap: '0.5rem' }}>
                <strong style={{ fontSize: '1.25rem' }}>Page title</strong>
                <span>Your site’s content appears here.</span>
            </div>
        </BrowserFrame>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';

const preview: PreviewSourceDefinition = {
    label: 'Devices',
    title: 'Browser frame with device buttons',
    language: 'tsx',
    source: true,
    render: () => <BrowserFrameDevicesExample />,
};

export default preview;
