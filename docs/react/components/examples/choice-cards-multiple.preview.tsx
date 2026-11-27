// #region example
import { useState } from 'react';
import { ChoiceCard, ChoiceCards } from '@verbb/plugin-kit-react/components';

const finishes = [
    { value: 'oak', label: 'Oak', description: 'Light, open grain.', background: 'linear-gradient(135deg, #d9b88a, #c49a64)' },
    { value: 'walnut', label: 'Walnut', description: 'Dark and even.', background: 'linear-gradient(135deg, #7a5536, #5a3c25)' },
    { value: 'ash', label: 'Ash', description: 'Pale with a strong figure.', background: 'linear-gradient(135deg, #eadfca, #d8c7a6)' },
];

export function ChoiceCardsMultipleExample() {
    const [selected, setSelected] = useState<string[]>(['oak']);

    return (
        <ChoiceCards
            label="Finishes"
            instructions="Choose any that apply."
            name="finishes[]"
            columns="auto"
            indicator="end"
            multiple
            value={selected}
            onPkChange={(event) => setSelected(event.detail.value as string[])}
        >
            {finishes.map((finish) => (
                <ChoiceCard key={finish.value} value={finish.value} mediaPosition="top">
                    <span slot="media" style={{ display: 'block', height: 76, borderRadius: 4, background: finish.background }} />
                    {finish.label}
                    <span slot="description">{finish.description}</span>
                </ChoiceCard>
            ))}
        </ChoiceCards>
    );
}
// #endregion example

import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';

const preview: PreviewSourceDefinition = {
    label: 'Multiple choice cards',
    title: 'Multiple choice cards',
    language: 'tsx',
    source: true,
    render: () => <ChoiceCardsMultipleExample />,
};

export default preview;
