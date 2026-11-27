import { css } from 'lit';

export const pkChoiceCardStyles = css`
    @layer pk-component {
        :host {
            display: grid;
            min-width: 0;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        /* In a joined group the hovered or selected card sits above its neighbours, so the shared border doesn't
           cover its ring, and the focused card sits above that. */
        :host(:hover),
        :host([checked]) {
            z-index: 1;
        }

        :host(:focus-within) {
            z-index: 2;
        }

        [hidden] {
            display: none !important;
        }

        .tooltip {
            display: grid;
            min-width: 0;
        }

        .card {
            --_selected: var(--pk-choice-cards-selected-color, var(--pk-color-blue-600));
            --_selected-background: var(--pk-choice-cards-selected-background, var(--pk-color-blue-50));
            position: relative;
            display: flex;
            gap: 0.625rem;
            align-items: flex-start;
            box-sizing: border-box;
            min-width: 0;
            margin: 0;
            padding: var(--pk-choice-cards-padding, 0.6875rem 0.8125rem);
            border: 1px solid var(--pk-color-gray-200);
            border-radius: var(--pk-radius-lg);
            background: var(--pk-color-white);
            color: var(--pk-color-gray-800);
            cursor: pointer;
            user-select: none;
            transition: border-color 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease;
        }

        .card--sm {
            gap: 0.5rem;
            padding: var(--pk-choice-cards-padding, 0.5rem 0.625rem);
        }

        .card:hover {
            border-color: var(--pk-color-gray-300);
        }

        .card--invalid {
            border-color: var(--pk-color-rose-400);
        }

        /* A 1px border plus a 1px inset ring draws a 2px ring without changing the card's size. */
        .card--checked,
        .card--checked:hover {
            border-color: var(--_selected);
            background: var(--_selected-background);
            box-shadow: inset 0 0 0 1px var(--_selected);
        }

        /* The ring is offset from the card so it stays distinct from the selected ring. */
        .card:has(.input:focus-visible) {
            outline: 2px solid var(--pk-color-sky-600);
            outline-offset: 2px;
        }

        .card--disabled {
            cursor: not-allowed;
            opacity: 0.55;
        }

        .card--disabled:hover {
            border-color: var(--pk-color-gray-200);
        }

        .card--disabled.card--checked:hover {
            border-color: var(--_selected);
        }

        .card--indicator-end:not(.card--top) {
            padding-inline-end: calc(1rem + 1.25rem);
        }

        .card--top {
            flex-direction: column;
            align-items: stretch;
            gap: 0.5rem;
        }

        /* Joined groups share borders: each card overlaps the one before it by a pixel, and only the outer corners
           of the group are rounded. */
        .card--joined-row,
        .card--joined-column {
            border-radius: 0;
        }

        .card--joined-row:not(.card--joined-first) {
            margin-inline-start: -1px;
        }

        .card--joined-column:not(.card--joined-first) {
            margin-block-start: -1px;
        }

        .card--joined-row.card--joined-first {
            border-start-start-radius: var(--pk-radius-lg);
            border-end-start-radius: var(--pk-radius-lg);
        }

        .card--joined-row.card--joined-last {
            border-start-end-radius: var(--pk-radius-lg);
            border-end-end-radius: var(--pk-radius-lg);
        }

        .card--joined-column.card--joined-first {
            border-start-start-radius: var(--pk-radius-lg);
            border-start-end-radius: var(--pk-radius-lg);
        }

        .card--joined-column.card--joined-last {
            border-end-start-radius: var(--pk-radius-lg);
            border-end-end-radius: var(--pk-radius-lg);
        }

        .input {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
            opacity: 0;
            appearance: none;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        /* The indicator sits beside the title's first line. */
        .indicator {
            display: inline-flex;
            flex: none;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            width: 1rem;
            height: 1rem;
            margin-block-start: calc((var(--pk-line-height) * 1em - 1rem) / 2);
            border: 1px solid var(--pk-color-gray-300);
            background: var(--pk-color-white);
            color: var(--pk-color-white);
            transition: border-color 0.12s ease, background-color 0.12s ease, box-shadow 0.12s ease;
        }

        .indicator--radio {
            border-radius: 9999px;
        }

        .indicator--check {
            border-radius: var(--pk-radius-md);
        }

        .indicator--check svg {
            width: 0.6875rem;
            height: 0.6875rem;
            opacity: 0;
        }

        .indicator--end {
            position: absolute;
            inset-block-start: 0.5625rem;
            inset-inline-end: 0.5625rem;
            margin: 0;
        }

        .card--sm .indicator--end {
            inset-block-start: 0.4375rem;
            inset-inline-end: 0.4375rem;
        }

        .card--invalid .indicator {
            border-color: var(--pk-color-rose-600);
        }

        .card--checked .indicator {
            border-color: var(--_selected);
        }

        .card--checked .indicator--radio {
            box-shadow: inset 0 0 0 4px var(--_selected);
        }

        .card--checked .indicator--check {
            background: var(--_selected);
        }

        .card--checked .indicator--check svg {
            opacity: 1;
        }

        .media {
            display: flex;
            flex: none;
            align-items: center;
            justify-content: center;
            min-width: 0;
        }

        .card--top .media {
            display: block;
        }

        .content {
            display: flex;
            flex: 1;
            gap: inherit;
            align-items: flex-start;
            min-width: 0;
        }

        .body {
            display: grid;
            flex: 1;
            gap: 0.125rem;
            min-width: 0;
        }

        .title {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.375rem;
            align-items: center;
            min-width: 0;
            font-weight: 600;
            overflow-wrap: anywhere;
        }

        .description {
            display: block;
            color: var(--pk-color-gray-500);
            font-size: var(--pk-font-size-sm);
            overflow-wrap: anywhere;
        }

        .card--sm .title {
            font-size: var(--pk-font-size-sm);
        }

        .card--sm .description {
            font-size: 0.75rem;
        }

        /* Keeps the indicator on the smaller title's first line. */
        .card--sm .indicator {
            font-size: var(--pk-font-size-sm);
        }

        /* A badge wraps to its own line as a whole rather than breaking inside its text. */
        .badge {
            display: inline-flex;
            align-items: center;
            font-weight: 400;
            white-space: nowrap;
            overflow-wrap: normal;
        }
    }
`;
