import { css } from 'lit';

export const pkWizardStyles = css`
    @layer pk-component {
        :host {
            display: block;
            container-type: inline-size;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            font-weight: 400;
            line-height: var(--pk-line-height);
            color: var(--pk-color-gray-800);
            --pk-wizard-accent: var(--pk-color-gray-800);
            --pk-wizard-done: var(--pk-color-emerald-600);
            --pk-wizard-error: var(--pk-color-red-700);
            --pk-wizard-padding: 1.5rem;
            --pk-wizard-rail-width: 15rem;
            --pk-wizard-footer-background: var(--pk-color-gray-50);
            --_line: var(--pk-color-gray-200);
            --_muted: var(--pk-color-gray-500);
            --_marker: 1.625rem;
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

        .base {
            display: flex;
            flex-direction: column;
        }

        .steps {
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .step-target {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0;
            padding: 0;
            border: 0;
            background: none;
            font: inherit;
            color: inherit;
            text-align: inherit;
        }

        button.step-target {
            cursor: pointer;
            border-radius: var(--pk-radius-sm);
        }

        button.step-target:hover .label {
            text-decoration: underline;
            text-underline-offset: 3px;
        }

        button.step-target:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
        }

        .marker {
            display: inline-grid;
            place-items: center;
            flex: none;
            width: var(--_marker);
            height: var(--_marker);
            border-radius: 50%;
            background: var(--pk-color-white, #fff);
            box-shadow: inset 0 0 0 2px var(--_line);
            color: var(--_muted);
            font-size: 12px;
            font-weight: 600;
            position: relative;
            z-index: 1;
        }

        .marker svg {
            width: 0.75rem;
            height: 0.75rem;
            fill: none;
            stroke: currentColor;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .label {
            color: var(--_muted);
        }

        [data-view='current'] .marker {
            background: var(--pk-wizard-accent);
            box-shadow: none;
            color: #fff;
        }

        [data-view='current'] .marker[data-error] {
            background: var(--pk-wizard-error);
        }

        [data-view='current'] .label {
            color: var(--pk-color-gray-900);
            font-weight: 600;
        }

        [data-view='done'] .marker {
            background: var(--pk-wizard-done);
            box-shadow: none;
            color: #fff;
        }

        [data-view='done'] .label {
            color: var(--pk-color-gray-700);
        }

        [data-view='error'] .marker {
            background: var(--pk-wizard-error);
            box-shadow: none;
            color: #fff;
        }

        [data-view='error'] .label,
        [data-view='error'] .summary {
            color: var(--pk-wizard-error);
        }

        [data-view='skipped'] .label {
            text-decoration: line-through;
        }

        .heading {
            font-size: 1.0625rem;
            font-weight: 650;
            color: var(--pk-color-gray-900);
        }

        .progress-text {
            font-size: var(--pk-font-size-sm);
            color: var(--_muted);
        }

        .panel {
            display: block;
            padding: var(--pk-wizard-padding);
            outline: none;
        }

        .footer {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem var(--pk-wizard-padding);
            border-top: 1px solid var(--pk-color-gray-150);
            background: var(--pk-wizard-footer-background);
            position: sticky;
            bottom: 0;
            z-index: 2;
        }

        .footer {
            justify-content: space-between;
        }

        .footer-start,
        .footer-end {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }

        .footer-end {
            margin-left: auto;
        }

        /* Stepper: connected markers across the top. */
        .stepper {
            padding: 1.125rem var(--pk-wizard-padding) 1rem;
            border-bottom: 1px solid var(--pk-color-gray-150);
        }

        .stepper .steps {
            display: flex;
        }

        .stepper .step {
            flex: 1;
            position: relative;
            display: flex;
            justify-content: center;
        }

        .stepper .step::before {
            content: '';
            position: absolute;
            top: calc(var(--_marker) / 2 - 1px);
            left: -50%;
            right: 50%;
            height: 2px;
            background: var(--_line);
        }

        .stepper .step:first-child::before {
            display: none;
        }

        .stepper .step:is([data-view='done'], [data-view='current'], [data-view='error'])::before {
            background: var(--pk-wizard-done);
        }

        .stepper .step-target {
            flex-direction: column;
            gap: 0.375rem;
            text-align: center;
            font-size: var(--pk-font-size-sm);
        }

        @container (max-width: 34rem) {
            .stepper .step:not([data-view='current']) .label {
                position: absolute;
                width: 1px;
                height: 1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
            }
        }

        /* Rail: steps down the side with summaries of finished steps. */
        :host([layout='rail']) .base {
            display: grid;
            grid-template-columns: var(--pk-wizard-rail-width) minmax(0, 1fr);
        }

        .rail {
            border-right: 1px solid var(--pk-color-gray-150);
            background: var(--pk-color-gray-50);
            padding: 1rem 0;
        }

        .rail .step {
            position: relative;
        }

        .rail .step:not(:last-child)::after {
            content: '';
            position: absolute;
            left: calc(1.125rem + var(--_marker) / 2 - 1px);
            top: calc(0.625rem + var(--_marker));
            bottom: calc(-0.625rem + 2px);
            width: 2px;
            background: var(--_line);
        }

        .rail .step[data-view='done']:not(:last-child)::after {
            background: var(--pk-wizard-done);
        }

        .rail .step-target {
            width: 100%;
            align-items: flex-start;
            gap: 0.625rem;
            padding: 0.625rem 1.125rem;
        }

        .rail .step[data-view='current'] {
            background: var(--pk-color-white, #fff);
            box-shadow: inset 3px 0 0 var(--pk-wizard-accent);
        }

        .rail .label {
            font-weight: 600;
        }

        .rail [data-view='upcoming'] .label {
            font-weight: 500;
        }

        .rail .text {
            display: grid;
            gap: 0.125rem;
            min-width: 0;
            padding-top: 0.1875rem;
        }

        .rail .summary {
            font-size: 12px;
            color: var(--_muted);
            overflow-wrap: anywhere;
        }

        .main {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .main .panel {
            flex: 1;
        }

        .main .header {
            display: grid;
            gap: 0.125rem;
            padding: 1.25rem var(--pk-wizard-padding) 0;
        }

        @container (max-width: 30rem) {
            :host([layout='rail']) .base {
                grid-template-columns: minmax(0, 1fr);
            }

            .rail {
                border-right: 0;
                border-bottom: 1px solid var(--pk-color-gray-150);
                padding: 0.5rem;
                overflow-x: auto;
                scrollbar-width: none;
            }

            .rail .steps {
                display: flex;
                gap: 0.25rem;
            }

            .rail .step::after,
            .rail .summary {
                display: none;
            }

            .rail .step[data-view='current'] {
                box-shadow: inset 0 -2px 0 var(--pk-wizard-accent);
            }

            .rail .step-target {
                white-space: nowrap;
                padding: 0.5rem 0.625rem;
            }
        }

        /* Compact: a heading, progress text and a segmented bar, for dialogs. */
        :host([layout='compact']) .header {
            display: grid;
            gap: 0.625rem;
            padding: 1.125rem var(--pk-wizard-padding) 0.25rem;
        }

        .header-row {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            gap: 0.25rem 0.75rem;
        }

        .header-row .heading {
            margin-right: auto;
        }

        .progress {
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: 1fr;
            gap: 0.25rem;
        }

        .progress i {
            height: 4px;
            border-radius: 2px;
            background: var(--_line);
        }

        .progress i[data-view='done'] {
            background: var(--pk-wizard-done);
        }

        .progress i[data-view='current'] {
            background: var(--pk-wizard-accent);
        }

        .progress i[data-view='error'] {
            background: var(--pk-wizard-error);
        }

        :host([layout='compact']) .panel {
            padding-top: 0.75rem;
        }
    }
`;
