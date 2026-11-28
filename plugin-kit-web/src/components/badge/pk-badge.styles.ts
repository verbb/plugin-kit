import { css } from 'lit';
import { statusToneStyles } from '../status/status-tones.js';

export const pkBadgeStyles = css`
    @layer pk-component {
        :host {
            display: inline-flex;
            vertical-align: middle;
            max-width: 100%;
            font-family: var(--pk-font-family, system-ui, sans-serif);
        }

        .base {
            --_text: var(--pk-color-gray-900);
            --_tint: var(--pk-badge-neutral-tint, var(--pk-color-gray-500));
            --_fill: 15%;
            display: inline-flex;
            align-items: start;
            gap: 0.25rem;
            max-width: 100%;
            box-sizing: border-box;
            margin: 0;
            padding: 0.25rem 0.5rem;
            border: 0;
            /* Half the single-line height: a full capsule on one line that stays tidy when the label wraps. */
            border-radius: var(--pk-badge-radius, calc(0.5lh + 0.25rem));
            background: var(
                --pk-badge-background,
                color-mix(in srgb, var(--_tint) var(--_fill), transparent)
            );
            color: var(--pk-badge-color, var(--_text));
            font-family: inherit;
            font-size: var(--pk-badge-font-size, 0.75rem);
            font-weight: 500;
            line-height: 1.1;
            text-align: start;
            text-decoration: none;
            appearance: none;
        }

        :host([shape='square']) .base {
            border-radius: var(--pk-badge-radius, var(--pk-radius-md));
        }

        /* Craft's status labels set uppercase text a size smaller so it matches sentence case visually. */
        :host([uppercase]) .base {
            font-size: var(--pk-badge-font-size, 0.6875rem);
            text-transform: uppercase;
        }

        :host([marker='dot']) .base {
            padding-inline-start: 0.25rem;
        }

        :host([marker='icon']) .base {
            padding-inline-start: 0.375rem;
        }

        .label {
            min-width: 0;
            overflow-wrap: anywhere;
        }

        /* One line box tall, so the marker centres on the first line of a wrapped label. */
        .marker {
            display: inline-flex;
            flex: none;
            align-items: center;
            height: 1lh;
        }

        .marker[hidden] {
            display: none;
        }

        pk-status {
            width: 0.75rem;
            height: 0.75rem;
        }

        .marker pk-icon,
        .marker ::slotted(*) {
            font-size: var(--pk-badge-icon-size, 0.75rem);
        }

        a.base,
        button.base {
            cursor: pointer;
            transition: background-color 120ms ease;
        }

        a.base:hover,
        button.base:hover {
            --_fill: 25%;
        }

        a.base:focus,
        button.base:focus {
            outline: none;
        }

        a.base:focus-visible,
        button.base:focus-visible {
            box-shadow: var(--pk-shadow-focus);
        }

        ${statusToneStyles}
    }
`;
