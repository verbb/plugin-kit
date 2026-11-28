// #region example
import { Badge } from '@verbb/plugin-kit-react/components';

export function BadgeMarkersExample() {
    return (
        <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Badge variant="red" marker="dot" uppercase>2 failed to index</Badge>
                <Badge variant="green" marker="dot" uppercase>Up to date</Badge>
                <Badge variant="orange" marker="dot" uppercase>Deleted field</Badge>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Badge variant="orange" marker="icon" icon="clock">2 waiting</Badge>
                <Badge variant="orange" marker="icon" icon="triangle-exclamation">Deleted field</Badge>
                <Badge variant="red" marker="icon" icon="triangle-exclamation">2 failed to index</Badge>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Badge variant="blue">Beta</Badge>
                <Badge>12 entries</Badge>
                <Badge variant="purple">Templates only</Badge>
            </div>
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';
const preview: PreviewSourceDefinition = {
    label: 'Markers',
    title: 'Markers',
    language: 'tsx',
    source: true,
    render: () => <BadgeMarkersExample />,
};
export default preview;
