// #region example
import { Badge } from '@verbb/plugin-kit-react/components';

export function BadgeShapesExample() {
    return (
        <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Badge variant="green" marker="dot">Round</Badge>
                <Badge variant="orange" marker="icon" icon="clock">Round</Badge>
                <Badge variant="blue">Round</Badge>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <Badge variant="green" marker="dot" shape="square">Square</Badge>
                <Badge variant="orange" marker="icon" icon="clock" shape="square">Square</Badge>
                <Badge variant="blue" shape="square">Square</Badge>
            </div>
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';
const preview: PreviewSourceDefinition = {
    label: 'Shapes',
    title: 'Shapes',
    language: 'tsx',
    source: true,
    render: () => <BadgeShapesExample />,
};
export default preview;
