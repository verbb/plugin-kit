import { css } from 'lit';

export const pkChoiceCardsStyles = css`
    @layer pk-component {
        :host {
            display: block;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        .form-control {
            position: relative;
        }

        .cards {
            --_min-width: var(--pk-choice-cards-min-width, 180px);
            display: grid;
            grid-template-columns: repeat(var(--_columns, 1), minmax(0, 1fr));
            gap: var(--pk-choice-cards-gap, 0.5rem);
        }

        :host([size='sm']) .cards {
            --_min-width: var(--pk-choice-cards-min-width, 110px);
            gap: var(--pk-choice-cards-gap, 0.375rem);
        }

        .cards--auto {
            grid-template-columns: repeat(auto-fill, minmax(min(var(--_min-width), 100%), 1fr));
        }

        .cards--stacked {
            grid-template-columns: minmax(0, 1fr);
        }

        .cards--joined,
        :host([size='sm']) .cards--joined {
            gap: 0;
        }

        /* Resolves the minimum card width to pixels, so the group can tell when fixed columns no longer fit. */
        .min-width-probe {
            position: absolute;
            visibility: hidden;
            width: var(--pk-choice-cards-min-width, 180px);
            height: 0;
            pointer-events: none;
        }

        :host([size='sm']) .min-width-probe {
            width: var(--pk-choice-cards-min-width, 110px);
        }
    }
`;
