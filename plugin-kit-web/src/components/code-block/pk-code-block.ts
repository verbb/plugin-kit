import { html, nothing, type PropertyValues } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { customElement, property, state } from '../../decorators.js';

import { PkElement } from '../../base/pk-element.js';
import { PkCopyErrorEvent, PkCopyEvent } from '../../events/pk-copy.js';
import { check, circleExclamation, copy, renderIconHtml } from '../../icons/index.js';
import { copyToClipboard } from '../../utils/copy-to-clipboard.js';
import { highlightCode, type PkCodeBlockLanguage, type PkCodeLine } from './highlight.js';
import { pkCodeBlockStyles } from './pk-code-block.styles.js';

export type { PkCodeBlockLanguage } from './highlight.js';
export type PkCodeBlockAppearance = 'dark' | 'light';
type CopyState = 'idle' | 'copied' | 'failed';

const ICONS: Record<CopyState, string> = {
    idle: renderIconHtml(copy),
    copied: renderIconHtml(check),
    failed: renderIconHtml(circleExclamation),
};

const RESULT_MS = 2000;

/** Platform copy shortcut for the failure hint, so it matches the keys the person has. */
function copyShortcut(): string {
    const platform =
        (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
        navigator.platform ??
        '';

    return /mac|iphone|ipad|ipod/i.test(platform) ? '⌘C' : 'Ctrl+C';
}

/**
 * Text content as written between the tags, without the blank lines around it or the indent every line shares,
 * which usually comes from the surrounding markup.
 */
function normaliseTextContent(text: string): string {
    const lines = text.replace(/\r\n?/g, '\n').replace(/^(?:[ \t]*\n)+/, '').replace(/\s+$/, '').split('\n');
    const indents = lines.filter((line) => line.trim()).map((line) => /^[ \t]*/.exec(line)?.[0].length ?? 0);
    const shared = indents.length ? Math.min(...indents) : 0;

    return lines.map((line) => line.slice(Math.min(shared, /^[ \t]*/.exec(line)?.[0].length ?? 0))).join('\n');
}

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
@customElement('pk-code-block')
export class PkCodeBlock extends PkElement {
    static override styles = pkCodeBlockStyles;

    /** Code to show. When empty, the element's text content is shown instead. */
    @property()
    code = '';

    /** Highlighting rules: `twig` (including HTML), `html`, `json`, `shell`, `http` or `text` for none. */
    @property({ reflect: true })
    language: PkCodeBlockLanguage = 'text';

    /** Dark (the default) or a white block with the same layout. */
    @property({ reflect: true })
    appearance: PkCodeBlockAppearance = 'dark';

    /** Wraps long lines instead of scrolling. Use it in narrow panels. */
    @property({ type: Boolean, reflect: true })
    wrap = false;

    /** Header text, such as a filename. Also names the scrolling region for assistive technology. */
    @property()
    label = '';

    /** Tallest the code gets before it scrolls, as a CSS length such as `340px`. */
    @property({ attribute: 'max-height' })
    maxHeight = '';

    /** Hides the copy button. */
    @property({ type: Boolean, attribute: 'hide-copy', reflect: true })
    hideCopy = false;

    /** Accessible name of the scrolling region when there's no `label`. */
    @property({ attribute: 'region-label' })
    regionLabel = 'Code';

    /** Copy button's accessible name, also shown as text in the header. */
    @property({ attribute: 'copy-label' })
    copyLabel = 'Copy';

    /** Shown and announced for two seconds after copying. */
    @property({ attribute: 'copied-label' })
    copiedLabel = 'Copied';

    /** Shown and announced when copying fails. Defaults to the platform's copy shortcut, such as “Press ⌘C”. */
    @property({ attribute: 'copy-failed-label' })
    copyFailedLabel = '';

    @state()
    private copyState: CopyState = 'idle';

    @state()
    private textContentCode = '';

    @state()
    private hasMore = false;

    private resultTimer?: number;
    private lines: PkCodeLine[] = [];
    private linesKey = '';
    private readonly textObserver = new MutationObserver(() => this.readTextContent());
    private readonly resizeObserver = new ResizeObserver(() => this.updateOverflow());

    /** The code this block shows and copies. */
    get value(): string {
        return this.code || this.textContentCode;
    }

    override connectedCallback(): void {
        super.connectedCallback();
        this.readTextContent();
        this.textObserver.observe(this, { characterData: true, childList: true, subtree: true });
    }

    override disconnectedCallback(): void {
        this.textObserver.disconnect();
        this.resizeObserver.disconnect();
        window.clearTimeout(this.resultTimer);
        super.disconnectedCallback();
    }

    protected override firstUpdated(): void {
        const scroll = this.scrollRegion;

        if (scroll) {
            this.resizeObserver.observe(scroll);
        }
    }

    protected override updated(changed: PropertyValues): void {
        if (changed.has('code') || changed.has('wrap') || changed.has('language') || changed.has('textContentCode')) {
            this.updateOverflow();
        }
    }

    /** Copies the code, then shows the result on the button for two seconds. */
    async copy(): Promise<void> {
        const value = this.value;

        window.clearTimeout(this.resultTimer);

        try {
            if (!value) {
                throw new Error('Nothing to copy.');
            }

            await copyToClipboard(value);
            this.copyState = 'copied';
            this.dispatchEvent(new PkCopyEvent(value));
        } catch {
            this.copyState = 'failed';
            this.selectCode();
            this.dispatchEvent(new PkCopyErrorEvent());
        }

        this.resultTimer = window.setTimeout(() => {
            this.copyState = 'idle';
        }, RESULT_MS);
    }

    private get scrollRegion(): HTMLElement | null {
        return this.renderRoot.querySelector('.scroll');
    }

    private readTextContent(): void {
        this.textContentCode = normaliseTextContent(this.textContent ?? '');
    }

    /** Selects the code so it can be copied from the keyboard when the clipboard isn't available. */
    private selectCode(): void {
        const code = this.renderRoot.querySelector('code');
        const selection = window.getSelection();

        if (!code || !selection) {
            return;
        }

        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
    }

    private updateOverflow = (): void => {
        const scroll = this.scrollRegion;

        // Wrapped code never overflows sideways, so the fade only shows while scrolled code has more to the right.
        this.hasMore = Boolean(scroll && !this.wrap && scroll.scrollLeft + scroll.clientWidth < scroll.scrollWidth - 1);
    };

    private get highlightedLines(): PkCodeLine[] {
        const key = `${this.language}\u0000${this.value}`;

        if (key !== this.linesKey) {
            this.linesKey = key;
            this.lines = highlightCode(this.value, this.language);
        }

        return this.lines;
    }

    private renderCopyButton() {
        if (this.hideCopy) {
            return nothing;
        }

        const failedLabel = this.copyFailedLabel || `Press ${copyShortcut()}`;
        const resultLabel = this.copyState === 'copied' ? this.copiedLabel : this.copyState === 'failed' ? failedLabel : '';
        const text = resultLabel || (this.label ? this.copyLabel : '');

        return html`<button
            part="copy-button"
            class="copy copy--${this.copyState}"
            type="button"
            aria-label=${this.copyLabel}
            title=${this.copyLabel}
            @click=${this.copy}
        >${unsafeHTML(ICONS[this.copyState])}${text ? html`<span class="copy-text" aria-hidden="true">${text}</span>` : nothing}</button>`;
    }

    override render() {
        const announcement =
            this.copyState === 'copied'
                ? this.copiedLabel
                : this.copyState === 'failed'
                  ? this.copyFailedLabel || `Press ${copyShortcut()}`
                  : '';
        const hasHeader = Boolean(this.label);
        const style = this.maxHeight ? `max-height: ${this.maxHeight}` : nothing;

        // The pre and its lines are written without whitespace between them, because the pre preserves it.
        return html`<div part="base" class="base ${hasHeader ? 'has-header' : ''} ${this.hasMore ? 'has-more' : ''}">
            ${hasHeader
                ? html`<div part="header" class="header"><span part="label" class="label">${this.label}</span>${this.renderCopyButton()}</div>`
                : nothing}
            <div
                part="scroll"
                class="scroll"
                tabindex="0"
                role="region"
                aria-label=${this.label || this.regionLabel}
                style=${style}
                @scroll=${this.updateOverflow}
            ><pre part="code" class="code ${hasHeader || this.hideCopy ? '' : 'has-copy'}"><code>${this.highlightedLines.map(
                (line) => html`<span class="line" style="--pk-code-block-indent: ${line.indent}ch">${line.tokens.map(
                    ([role, text]) => (role ? html`<span class="t-${role}">${text}</span>` : text),
                )}</span>`,
            )}</code></pre></div>
            ${hasHeader ? nothing : this.renderCopyButton()}
            <div class="fade" aria-hidden="true"></div>
            <span class="sr-only" role="status">${announcement}</span>
        </div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-code-block': PkCodeBlock;
    }
}
