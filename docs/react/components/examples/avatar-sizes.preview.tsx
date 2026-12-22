// #region example
import { Avatar } from '@verbb/plugin-kit-react/components';

export function AvatarSizesExample() {
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar size={20} fullName="Mia Chen" userId={3} />
                20px
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar size={24} fullName="Sam Lee" userId={7} />
                24px
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar size={32} fullName="Alex Morgan" userId={12} />
                32px
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar size={48} fullName="Jordan Price" />
                48px
            </span>
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';
const preview: PreviewSourceDefinition = {
    label: 'Sizes',
    title: 'Sizes',
    language: 'tsx',
    source: true,
    render: () => <AvatarSizesExample />,
};
export default preview;
