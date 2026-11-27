import { default as React } from 'react';
import { EventName } from '@lit/react';
import { PkChoiceCard, PkChoiceCardMediaPosition } from '@verbb/plugin-kit-web/components/choice-cards/pk-choice-card.js';
import { PkChoiceCards, PkChoiceCardsChangeDetail, PkChoiceCardsColumns, PkChoiceCardsIndicator, PkChoiceCardsSize, PkChoiceCardsValue } from '@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js';
declare const PkChoiceCardsElement: import('@lit/react').ReactWebComponent<PkChoiceCards, {
    onPkChange: EventName<CustomEvent<PkChoiceCardsChangeDetail>>;
    onInput: string;
    onChange: string;
}>;
declare const PkChoiceCardElement: import('@lit/react').ReactWebComponent<PkChoiceCard, {}>;
type PkChoiceCardsElementProps = React.ComponentProps<typeof PkChoiceCardsElement>;
type PkChoiceCardElementProps = React.ComponentProps<typeof PkChoiceCardElement>;
/** React facade over `<pk-choice-cards>`. Behaviour and styles live in the web component. */
export declare const ChoiceCards: React.ForwardRefExoticComponent<Omit<Omit<React.HTMLAttributes<PkChoiceCards>, "defaultValue" | "onChange" | "onInput" | "form" | "input" | "label" | "value" | "columns" | "size" | "labels" | "connectedCallback" | "disconnectedCallback" | "render" | "createRenderRoot" | "performUpdate" | "renderOptions" | "renderRoot" | "isUpdatePending" | "hasUpdated" | "addController" | "removeController" | "attributeChangedCallback" | "requestUpdate" | "updateComplete" | "firstUpdated" | "updated" | "disabled" | "instructions" | "required" | "name" | "invalid" | "willUpdate" | "joined" | "multiple" | "onPkChange" | "assumeInteractionOn" | "validators" | "customError" | "valueHasChanged" | "hasInteracted" | "formResetCallback" | "formDisabledCallback" | "formStateRestoreCallback" | "validity" | "willValidate" | "validationMessage" | "getForm" | "checkValidity" | "reportValidity" | "resetValidity" | "setCustomValidity" | "indicator" | "selectedValues"> & {
    onPkChange?: ((e: CustomEvent<PkChoiceCardsChangeDetail>) => void) | undefined;
    onInput?: ((e: Event) => void) | undefined;
    onChange?: ((e: Event) => void) | undefined;
} & Partial<Omit<PkChoiceCards, keyof HTMLElement>> & React.RefAttributes<PkChoiceCards>, "ref"> & React.RefAttributes<PkChoiceCards>>;
/** React facade over `<pk-choice-card>`, used inside `ChoiceCards`. */
export declare const ChoiceCard: React.ForwardRefExoticComponent<Omit<Omit<React.HTMLAttributes<PkChoiceCard>, "join" | "value" | "size" | "connectedCallback" | "disconnectedCallback" | "render" | "createRenderRoot" | "performUpdate" | "renderOptions" | "renderRoot" | "isUpdatePending" | "hasUpdated" | "addController" | "removeController" | "attributeChangedCallback" | "requestUpdate" | "updateComplete" | "updated" | "disabled" | "required" | "invalid" | "multiple" | "indicator" | "disabledReason" | "mediaPosition" | "checked" | "forceDisabled" | "joinFirst" | "joinLast" | "controlTabIndex" | "positionInSet" | "setSize" | "isDisabled" | "focusControl"> & {} & Partial<Omit<PkChoiceCard, keyof HTMLElement>> & React.RefAttributes<PkChoiceCard>, "ref"> & React.RefAttributes<PkChoiceCard>>;
export { PkChoiceCardsElement, PkChoiceCardElement };
export type ChoiceCardsProps = PkChoiceCardsElementProps;
export type ChoiceCardProps = PkChoiceCardElementProps;
export type { PkChoiceCardMediaPosition, PkChoiceCardsChangeDetail, PkChoiceCardsColumns, PkChoiceCardsIndicator, PkChoiceCardsSize, PkChoiceCardsValue, };
//# sourceMappingURL=ChoiceCards.d.ts.map