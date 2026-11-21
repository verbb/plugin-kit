import { css } from 'lit';

export const pkBrowserFrameStyles = css`
    @layer pk-component {
        :host {
            display: block;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-sm);
            font-weight: 400;
            line-height: var(--pk-line-height);
            --pk-browser-frame-height: 32rem;
            --pk-browser-frame-tablet-width: 768px;
            --pk-browser-frame-phone-width: 390px;
            --pk-browser-frame-bar-background: var(--pk-color-gray-100);
            --pk-browser-frame-background: var(--pk-color-white, #fff);
            --pk-browser-frame-radius: var(--pk-radius-lg);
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
            border-radius: var(--pk-browser-frame-radius);
            overflow: hidden;
            box-shadow: 0 0 0 1px rgba(31, 41, 51, 0.08), 0 2px 8px -2px rgba(31, 41, 51, 0.12);
            background: var(--pk-browser-frame-background);
        }

        .bar {
            position: relative;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            min-height: 2.25rem;
            padding: 0.375rem 0.75rem;
            background: var(--pk-browser-frame-bar-background);
            border-bottom: 1px solid var(--pk-color-gray-150);
            color: var(--pk-color-gray-500);
        }

        .dots {
            display: inline-flex;
            flex: none;
            gap: 0.375rem;
        }

        .dots i {
            width: 0.625rem;
            height: 0.625rem;
            border-radius: 50%;
            background: var(--pk-color-gray-300);
        }

        :host([dots='color']) .dots i:nth-child(1) {
            background: #ff5f57;
        }

        :host([dots='color']) .dots i:nth-child(2) {
            background: #febc2e;
        }

        :host([dots='color']) .dots i:nth-child(3) {
            background: #28c840;
        }

        .address {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            flex: 1;
            min-width: 0;
            color: inherit;
            text-decoration: none;
        }

        .address-text {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        a.address:hover .address-text {
            text-decoration: underline;
            text-underline-offset: 3px;
            color: var(--pk-color-gray-700);
        }

        a.address:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
            border-radius: var(--pk-radius-sm);
        }

        svg {
            width: 0.875rem;
            height: 0.875rem;
            flex: none;
            fill: none;
            stroke: currentColor;
            stroke-width: 1.8;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        /* Device buttons and actions share one look: icon buttons on a grey pill. */
        .group {
            display: inline-flex;
            flex: none;
            align-items: center;
            gap: 1px;
            padding: 1px;
            border-radius: var(--pk-radius-md);
            background: var(--pk-color-gray-150);
        }

        .tool {
            display: inline-grid;
            place-items: center;
            width: 1.75rem;
            height: 1.5rem;
            padding: 0;
            border: 0;
            border-radius: var(--pk-radius-sm);
            background: transparent;
            color: var(--pk-color-gray-500);
            cursor: pointer;
        }

        .tool svg {
            width: 1rem;
            height: 1rem;
        }

        .tool:hover {
            color: var(--pk-color-gray-800);
            background: color-mix(in srgb, var(--pk-color-white, #fff) 60%, transparent);
        }

        .tool[aria-pressed='true'] {
            background: var(--pk-color-white, #fff);
            color: var(--pk-color-gray-800);
            box-shadow: 0 1px 2px rgba(31, 41, 51, 0.12);
        }

        .tool:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
        }

        /* Slotted buttons take the same height and radius as the built-in ones. */
        ::slotted(pk-button) {
            --pk-btn-height: 1.5rem;
            --pk-btn-padding-inline: 0.5rem;
            --pk-btn-radius: var(--pk-radius-sm);
            --pk-btn-icon-size: 1rem;
        }

        .progress {
            position: absolute;
            left: 0;
            bottom: -1px;
            height: 2px;
            width: 0;
            background: var(--pk-color-blue-500);
            opacity: 0;
        }

        .progress[data-active] {
            opacity: 1;
            animation: pk-browser-frame-progress 1.6s ease-out infinite;
        }

        @keyframes pk-browser-frame-progress {
            0% { width: 0; left: 0; }
            60% { width: 70%; left: 10%; }
            100% { width: 0; left: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
            .progress[data-active] {
                animation: none;
                width: 100%;
                opacity: 0.6;
            }
        }

        .viewport {
            display: flex;
            justify-content: center;
        }

        :host([device='tablet']) .viewport,
        :host([device='phone']) .viewport {
            background: var(--pk-color-gray-100);
            padding: 1rem;
        }

        .content {
            width: 100%;
            min-width: 0;
            background: var(--pk-browser-frame-background);
            transition: max-width 0.2s ease;
        }

        :host([device='tablet']) .content {
            max-width: var(--pk-browser-frame-tablet-width);
            box-shadow: 0 0 0 1px var(--pk-color-gray-200);
        }

        :host([device='phone']) .content {
            max-width: var(--pk-browser-frame-phone-width);
            box-shadow: 0 0 0 1px var(--pk-color-gray-200);
        }

        iframe {
            display: block;
            width: 100%;
            height: var(--pk-browser-frame-height);
            border: 0;
        }
    }
`;
