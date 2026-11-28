// #region example
import { useState } from 'react';
import { Badge } from '@verbb/plugin-kit-react/components';

export function BadgeInteractiveExample() {
    const [opened, setOpened] = useState(0);

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Badge variant="red" marker="dot" uppercase button onClick={() => setOpened((count) => count + 1)}>
                2 failed to index
            </Badge>
            <Badge variant="orange" marker="icon" icon="triangle-exclamation" href="#links-and-buttons">
                Deleted field
            </Badge>
            {opened > 0 && <span>Opened the failures {opened} times.</span>}
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';
const preview: PreviewSourceDefinition = {
    label: 'Links and Buttons',
    title: 'Links and Buttons',
    language: 'tsx',
    source: true,
    render: () => <BadgeInteractiveExample />,
};
export default preview;
