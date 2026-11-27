import React, { forwardRef } from 'react';
import type { EventName } from '@lit/react';
import {
    PkChoiceCard,
    type PkChoiceCardMediaPosition,
} from '@verbb/plugin-kit-web/components/choice-cards/pk-choice-card.js';
import {
    PkChoiceCards,
    type PkChoiceCardsChangeDetail,
    type PkChoiceCardsColumns,
    type PkChoiceCardsIndicator,
    type PkChoiceCardsSize,
    type PkChoiceCardsValue,
} from '@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js';

import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';
import { trueBooleanProps } from '../utils/lit-react-booleans.js';

const PkChoiceCardsElement = createPluginKitComponent({
    tagName: 'pk-choice-cards',
    elementClass: PkChoiceCards,
    react: React,
    events: {
        onPkChange: 'pk-change' as EventName<CustomEvent<PkChoiceCardsChangeDetail>>,
        onInput: 'input',
        onChange: 'change',
    },
});

const PkChoiceCardElement = createPluginKitComponent({
    tagName: 'pk-choice-card',
    elementClass: PkChoiceCard,
    react: React,
});

type PkChoiceCardsElementProps = React.ComponentProps<typeof PkChoiceCardsElement>;
type PkChoiceCardElementProps = React.ComponentProps<typeof PkChoiceCardElement>;

/** React facade over `<pk-choice-cards>`. Behaviour and styles live in the web component. */
export const ChoiceCards = forwardRef<PkChoiceCards, PkChoiceCardsElementProps>(function ChoiceCards(props, ref) {
    const {
        disabled, invalid, required, ...rest
    } = props;

    return (
        <PkChoiceCardsElement
            ref={ref}
            {...rest}
            {...trueBooleanProps(['disabled', 'invalid', 'required'], { disabled, invalid, required })}
        />
    );
});

ChoiceCards.displayName = 'ChoiceCards';

/** React facade over `<pk-choice-card>`, used inside `ChoiceCards`. */
export const ChoiceCard = forwardRef<PkChoiceCard, PkChoiceCardElementProps>(function ChoiceCard(props, ref) {
    const { disabled, ...rest } = props;

    return (
        <PkChoiceCardElement
            ref={ref}
            {...rest}
            {...trueBooleanProps(['disabled'], { disabled })}
        />
    );
});

ChoiceCard.displayName = 'ChoiceCard';

export { PkChoiceCardsElement, PkChoiceCardElement };
export type ChoiceCardsProps = PkChoiceCardsElementProps;
export type ChoiceCardProps = PkChoiceCardElementProps;
export type {
    PkChoiceCardMediaPosition,
    PkChoiceCardsChangeDetail,
    PkChoiceCardsColumns,
    PkChoiceCardsIndicator,
    PkChoiceCardsSize,
    PkChoiceCardsValue,
};
