// #region example
import { Badge } from '@verbb/plugin-kit-react/components';

export function BadgeColoursExample() {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(7rem, 1fr))', gap: 12, justifyItems: 'start' }}>
            <Badge variant="green" marker="dot">Green</Badge>
            <Badge variant="orange" marker="dot">Orange</Badge>
            <Badge variant="red" marker="dot">Red</Badge>
            <Badge variant="blue" marker="dot">Blue</Badge>
            <Badge variant="gray" marker="dot">Gray</Badge>
            <Badge variant="amber" marker="dot">Amber</Badge>
            <Badge variant="yellow" marker="dot">Yellow</Badge>
            <Badge variant="lime" marker="dot">Lime</Badge>
            <Badge variant="emerald" marker="dot">Emerald</Badge>
            <Badge variant="teal" marker="dot">Teal</Badge>
            <Badge variant="cyan" marker="dot">Cyan</Badge>
            <Badge variant="sky" marker="dot">Sky</Badge>
            <Badge variant="indigo" marker="dot">Indigo</Badge>
            <Badge variant="violet" marker="dot">Violet</Badge>
            <Badge variant="purple" marker="dot">Purple</Badge>
            <Badge variant="fuchsia" marker="dot">Fuchsia</Badge>
            <Badge variant="pink" marker="dot">Pink</Badge>
            <Badge variant="rose" marker="dot">Rose</Badge>
            <Badge variant="white" marker="dot">White</Badge>
            <Badge variant="black" marker="dot">Black</Badge>
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';
const preview: PreviewSourceDefinition = {
    label: 'Colours',
    title: 'Colours',
    language: 'tsx',
    source: true,
    render: () => <BadgeColoursExample />,
};
export default preview;
