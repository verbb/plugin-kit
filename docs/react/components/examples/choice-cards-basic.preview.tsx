// #region example
import { useState } from 'react';
import { ChoiceCard, ChoiceCards } from '@verbb/plugin-kit-react/components';

export function ChoiceCardsExample() {
    const [mode, setMode] = useState('password');

    return (
        <ChoiceCards
            label="Protect Control Panel"
            name="cpProtectionMode"
            columns={3}
            value={mode}
            onPkChange={(event) => setMode(String(event.detail.value))}
        >
            <ChoiceCard value="off">
                Off
                <span slot="description">Craft's login page is open to everyone.</span>
            </ChoiceCard>
            <ChoiceCard value="password">
                Password prompt
                <span slot="description">Visitors enter the site password first.</span>
            </ChoiceCard>
            <ChoiceCard value="allowedIpsOnly">
                Allowed IPs only
                <span slot="description">Everyone else gets a 404, signed-in users included.</span>
            </ChoiceCard>
        </ChoiceCards>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';

const preview: PreviewSourceDefinition = {
    label: 'Choice cards',
    title: 'Choice cards',
    language: 'tsx',
    source: true,
    render: () => <ChoiceCardsExample />,
};

export default preview;
