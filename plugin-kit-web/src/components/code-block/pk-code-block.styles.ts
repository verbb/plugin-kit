import { css } from 'lit';

export const pkCodeBlockStyles = css`
    @layer pk-component {
        /*
         * Dark is the default in both control panel themes, so generated code always reads as a code sample. Each
         * appearance sets its own syntax colours on the host, where page CSS on the element can override them.
         */
        :host {
            --pk-code-block-background: var(--pk-color-gray-900, hsl(210, 24%, 16%));
            --pk-code-block-color: #dfe6ee;
            --pk-code-block-border-color: transparent;
            --pk-code-block-radius: 6px;
            --pk-code-block-header-background: hsl(210, 24%, 13%);
            --pk-code-block-header-color: #9fb0c2;
            --pk-code-block-header-rule: rgba(255, 255, 255, 0.08);
            --pk-code-block-scrollbar: rgba(255, 255, 255, 0.22);
            --pk-code-block-copy-tint: hsl(211, 35%, 62%);
            --pk-code-block-focus: #7dd3fc;
            --pk-syntax-keyword: #c4b5fd;
            --pk-syntax-string: #86efac;
            --pk-syntax-property: #93c5fd;
            --pk-syntax-number: #fcd34d;
            --pk-syntax-function: #7dd3fc;
            --pk-syntax-delimiter: #fda4af;
            --pk-syntax-punctuation: #94a3b8;
            --pk-syntax-comment: #8b9bb0;

            display: block;
            min-width: 0;
            font-size: var(--pk-font-size-base, 14px);
        }

        :host([appearance='light']) {
            --pk-code-block-background: var(--pk-color-white, #fff);
            --pk-code-block-color: var(--pk-color-gray-800, hsl(209, 20%, 25%));
            --pk-code-block-border-color: var(--pk-color-gray-200, hsl(212, 30%, 85%));
            --pk-code-block-header-background: var(--pk-color-gray-50, hsl(212, 60%, 97%));
            --pk-code-block-header-color: var(--pk-color-gray-600, hsl(209, 14%, 37%));
            --pk-code-block-header-rule: var(--pk-color-gray-200, hsl(212, 30%, 85%));
            --pk-code-block-scrollbar: rgba(31, 41, 51, 0.25);
            --pk-code-block-focus: var(--pk-color-sky-600, #0284c7);
            --pk-syntax-keyword: #6d28d9;
            --pk-syntax-string: #15803d;
            --pk-syntax-property: #1d4ed8;
            --pk-syntax-number: #b45309;
            --pk-syntax-function: #0e7490;
            --pk-syntax-delimiter: #be123c;
            --pk-syntax-punctuation: #64748b;
            --pk-syntax-comment: #6b7785;
        }

        :host([hidden]) {
            display: none;
        }

        .base {
            position: relative;
            border-radius: var(--pk-code-block-radius);
            background: var(--pk-code-block-background);
            box-shadow: inset 0 0 0 1px var(--pk-code-block-border-color);
            color: var(--pk-code-block-color);
        }

        .header {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            box-sizing: border-box;
            height: 34px;
            padding: 0 5px 0 14px;
            border-bottom: 1px solid var(--pk-code-block-header-rule);
            border-radius: var(--pk-code-block-radius) var(--pk-code-block-radius) 0 0;
            background: var(--pk-code-block-header-background);
            color: var(--pk-code-block-header-color);
            font: 12px/1 var(--pk-font-family-mono);
        }

        .label {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .scroll {
            max-height: var(--pk-code-block-max-height, none);
            overflow: auto;
            border-radius: var(--pk-code-block-radius);
            scrollbar-width: thin;
            scrollbar-color: var(--pk-code-block-scrollbar) transparent;
        }

        .has-header .scroll {
            border-radius: 0 0 var(--pk-code-block-radius) var(--pk-code-block-radius);
        }

        .scroll:focus-visible {
            outline: 2px solid var(--pk-code-block-focus);
            outline-offset: 2px;
        }

        /* Inline-block grows to the longest line, so the right padding still shows at the end of a scroll. */
        .code {
            display: inline-block;
            box-sizing: border-box;
            min-width: 100%;
            margin: 0;
            padding: 10px 14px;
            font-family: var(--pk-font-family-mono);
            font-size: var(--pk-font-size-mono);
            line-height: 1.55;
            white-space: pre;
            tab-size: 4;
            vertical-align: top;
        }

        /* Room for the corner copy button at the end of the first line. */
        .code.has-copy {
            padding-inline-end: 46px;
        }

        .line {
            display: block;
            min-height: 1.55em;
        }

        /*
         * Wrapped lines hang 2ch past their own indent, so a wrapped line doesn't read as a new one. A float keeps the
         * first lines clear of the corner button, rather than narrowing every line.
         */
        :host([wrap]) .code {
            display: block;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        :host([wrap]) .code.has-copy {
            padding-inline-end: 14px;
        }

        :host([wrap]) .code.has-copy::before {
            content: '';
            float: inline-end;
            width: 34px;
            height: 26px;
        }

        :host([wrap]) .line {
            padding-inline-start: calc(var(--pk-code-block-indent, 0ch) + 2ch);
            text-indent: calc(-1 * (var(--pk-code-block-indent, 0ch) + 2ch));
        }

        /* Fades code under the copy button while there's more to scroll, and hides at the end. */
        .fade {
            position: absolute;
            inset-block: 0;
            inset-inline-end: 0;
            width: 56px;
            border-start-end-radius: var(--pk-code-block-radius);
            border-end-end-radius: var(--pk-code-block-radius);
            background: linear-gradient(to right, transparent, var(--pk-code-block-background) 80%);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.15s;
        }

        .has-header .fade {
            inset-block-start: 34px;
            border-start-end-radius: 0;
        }

        .has-more .fade {
            opacity: 1;
        }

        .copy {
            position: absolute;
            z-index: 1;
            inset-block-start: 5px;
            inset-inline-end: 5px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            box-sizing: border-box;
            height: 28px;
            min-width: 28px;
            margin: 0;
            padding: 0 6px;
            border: 1px solid color-mix(in srgb, var(--pk-code-block-background) 70%, var(--pk-code-block-copy-tint));
            border-radius: 5px;
            background: color-mix(in srgb, var(--pk-code-block-background) 90%, var(--pk-code-block-copy-tint));
            color: #b4c2d1;
            font: 600 12px/1 var(--pk-font-family);
            cursor: pointer;
            transition:
                background-color 0.12s,
                border-color 0.12s,
                color 0.12s;
        }

        .header .copy {
            position: static;
        }

        .copy svg {
            flex: none;
            width: 14px;
            height: 14px;
            fill: currentColor;
        }

        .copy:hover {
            border-color: color-mix(in srgb, var(--pk-code-block-background) 55%, var(--pk-code-block-copy-tint));
            background: color-mix(in srgb, var(--pk-code-block-background) 80%, var(--pk-code-block-copy-tint));
            color: #e6edf5;
        }

        .copy:focus-visible {
            outline: 2px solid var(--pk-code-block-focus);
            outline-offset: 1px;
        }

        .copy--copied,
        .copy--copied:hover {
            padding: 0 8px 0 7px;
            border-color: rgba(134, 239, 172, 0.4);
            background: color-mix(in srgb, var(--pk-code-block-background) 84%, #86efac);
            color: #a7f3c4;
        }

        .copy--failed,
        .copy--failed:hover {
            padding: 0 8px 0 7px;
            border-color: rgba(253, 164, 175, 0.45);
            background: color-mix(in srgb, var(--pk-code-block-background) 84%, #fda4af);
            color: #fecdd3;
        }

        .header .copy {
            padding: 0 8px 0 7px;
        }

        .copy-text {
            white-space: nowrap;
        }

        :host([appearance='light']) .copy {
            border-color: var(--pk-color-gray-200);
            background: var(--pk-color-white);
            color: var(--pk-color-gray-600);
        }

        :host([appearance='light']) .copy:hover {
            border-color: var(--pk-color-gray-300);
            background: var(--pk-color-gray-50);
            color: var(--pk-color-gray-900);
        }

        :host([appearance='light']) .copy--copied,
        :host([appearance='light']) .copy--copied:hover {
            border-color: #86efac;
            background: #f0fdf4;
            color: #15803d;
        }

        :host([appearance='light']) .copy--failed,
        :host([appearance='light']) .copy--failed:hover {
            border-color: #fda4af;
            background: #fff1f2;
            color: #be123c;
        }

        .t-keyword {
            color: var(--pk-syntax-keyword);
        }

        .t-string {
            color: var(--pk-syntax-string);
        }

        .t-property {
            color: var(--pk-syntax-property);
        }

        .t-number {
            color: var(--pk-syntax-number);
        }

        .t-function {
            color: var(--pk-syntax-function);
        }

        .t-delimiter {
            color: var(--pk-syntax-delimiter);
        }

        .t-punctuation {
            color: var(--pk-syntax-punctuation);
        }

        .t-comment {
            color: var(--pk-syntax-comment);
            font-style: italic;
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
        }

        @media (prefers-reduced-motion: reduce) {
            .fade,
            .copy {
                transition: none;
            }
        }
    }
`;
