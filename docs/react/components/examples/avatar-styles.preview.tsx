// #region example
import { Avatar } from '@verbb/plugin-kit-react/components';

const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23c9d8c5' d='M0 0h32v32H0z'/%3E%3Ccircle cx='16' cy='12.5' r='6' fill='%238d6b52'/%3E%3Cpath d='M4 32c1-8 6-11 12-11s11 3 12 11Z' fill='%233f5d73'/%3E%3C/svg%3E";

export function AvatarStylesExample() {
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar fullName="Mia Chen" userId={3} photo={photo} />
                Photo
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar fullName="Alex Morgan" userId={12} />
                Account
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar fullName="Jordan Price" />
                Guest
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Avatar icon="gear" />
                API client
            </span>
        </div>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';
const preview: PreviewSourceDefinition = {
    label: 'Styles',
    title: 'Styles',
    language: 'tsx',
    source: true,
    render: () => <AvatarStylesExample />,
};
export default preview;
