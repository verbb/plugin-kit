import { PropertyValues } from 'lit';
import { PkElement } from '../../base/pk-element.js';
import { PkCodeBlockLanguage } from './highlight.js';
export type { PkCodeBlockLanguage } from './highlight.js';
export type PkCodeBlockAppearance = 'dark' | 'light';
/**
 * Shows read-only code, such as a generated Twig snippet, with syntax highlighting and a copy button.
 *
 * Set the code with `code`, or write it as the element's text content. Long lines scroll by default, with a fade at
 * the right edge while there's more, or wrap with `wrap`, where each wrapped line hangs under its own indent.
 * `label` adds a header, such as a filename, and moves the copy button into it. The block is dark by default, and
 * `appearance="light"` gives a white block with the same layout.
 *
 * @event pk-copy - Emitted when the code is copied
 * @event pk-copy-error - Emitted when copying fails. The code is selected so it can be copied from the keyboard.
 *
 * @csspart base - Block wrapper
 * @csspart header - Header shown when `label` is set
 * @csspart label - Header label
 * @csspart scroll - Scrolling region around the code
 * @csspart code - The `pre` element
 * @csspart copy-button - Copy button
 *
 * @cssproperty --pk-code-block-background - Block background.
 * @cssproperty --pk-code-block-color - Plain code colour.
 * @cssproperty --pk-code-block-border-color - Block edge colour. Transparent on the dark block.
 * @cssproperty --pk-code-block-radius - Block corner radius.
 * @cssproperty --pk-code-block-header-background - Header background.
 * @cssproperty --pk-code-block-header-color - Header label colour.
 * @cssproperty --pk-code-block-max-height - Tallest the code gets before it scrolls. `max-height` sets it too.
 * @cssproperty --pk-code-block-copy-tint - Colour mixed into the block background for the copy button on the dark block.
 * @cssproperty --pk-syntax-keyword - Twig tags, HTML tag names and shell commands.
 * @cssproperty --pk-syntax-string - Quoted strings and attribute values.
 * @cssproperty --pk-syntax-property - Hash and JSON keys, HTML attributes and shell flags.
 * @cssproperty --pk-syntax-number - Numbers, `true`, `false` and `null`.
 * @cssproperty --pk-syntax-function - Functions, methods and Twig filters.
 * @cssproperty --pk-syntax-delimiter - Twig and HTML delimiters, such as `{% %}` and `<`.
 * @cssproperty --pk-syntax-punctuation - Brackets, commas and operators.
 * @cssproperty --pk-syntax-comment - Twig, HTML and shell comments.
 */
export declare class PkCodeBlock extends PkElement {
    static styles: import('lit').CSSResult;
    /** Code to show. When empty, the element's text content is shown instead. */
    code: string;
    /** Highlighting rules: `twig` (including HTML), `html`, `json`, `shell`, `http` or `text` for none. */
    language: PkCodeBlockLanguage;
    /** Dark (the default) or a white block with the same layout. */
    appearance: PkCodeBlockAppearance;
    /** Wraps long lines instead of scrolling. Use it in narrow panels. */
    wrap: boolean;
    /** Header text, such as a filename. Also names the scrolling region for assistive technology. */
    label: string;
    /** Tallest the code gets before it scrolls, as a CSS length such as `340px`. */
    maxHeight: string;
    /** Hides the copy button. */
    hideCopy: boolean;
    /** Accessible name of the scrolling region when there's no `label`. */
    regionLabel: string;
    /** Copy button's accessible name, also shown as text in the header. */
    copyLabel: string;
    /** Shown and announced for two seconds after copying. */
    copiedLabel: string;
    /** Shown and announced when copying fails. Defaults to the platform's copy shortcut, such as “Press ⌘C”. */
    copyFailedLabel: string;
    private copyState;
    private textContentCode;
    private hasMore;
    private resultTimer?;
    private lines;
    private linesKey;
    private readonly textObserver;
    private readonly resizeObserver;
    /** The code this block shows and copies. */
    get value(): string;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected firstUpdated(): void;
    protected updated(changed: PropertyValues): void;
    /** Copies the code, then shows the result on the button for two seconds. */
    copy(): Promise<void>;
    private get scrollRegion();
    private readTextContent;
    /** Selects the code so it can be copied from the keyboard when the clipboard isn't available. */
    private selectCode;
    private updateOverflow;
    private get highlightedLines();
    private renderCopyButton;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-code-block': PkCodeBlock;
    }
}
//# sourceMappingURL=pk-code-block.d.ts.map