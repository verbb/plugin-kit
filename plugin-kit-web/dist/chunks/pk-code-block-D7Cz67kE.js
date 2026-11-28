import { t as icons_exports } from "./icons-k1pvx6yX.js";
import { n as renderIconHtml } from "./render-DQZp_Rak.js";
import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { r as state, t as property } from "./decorators-BkErmuYK.js";
import { i as PkCopyEvent, r as PkCopyErrorEvent, t as copyToClipboard } from "./copy-to-clipboard-DcfZMZb-.js";
import { css, html, nothing } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
//#region src/components/code-block/highlight.ts
var TWIG_KEYWORDS = /* @__PURE__ */ new Set([
	"and",
	"as",
	"autoescape",
	"block",
	"do",
	"else",
	"elseif",
	"embed",
	"endautoescape",
	"endblock",
	"endembed",
	"endfor",
	"endif",
	"endmacro",
	"endpaginate",
	"endset",
	"endwith",
	"extends",
	"for",
	"from",
	"if",
	"import",
	"in",
	"include",
	"is",
	"macro",
	"not",
	"only",
	"or",
	"paginate",
	"set",
	"with"
]);
var LITERALS = /* @__PURE__ */ new Set([
	"true",
	"false",
	"null",
	"none"
]);
/**
* Twig expressions and JSON share one lexer. Identifiers are classified by their neighbours, so `key:` is a
* property, `name(` or `|name` a function, and a quoted string before `:` is a JSON key.
*/
var lexExpression = (code) => {
	const pattern = /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)|(\s+)|(\?\?|[^\s\w'"])|([\s\S])/gy;
	const matches = [];
	let match;
	while (match = pattern.exec(code)) matches.push(match);
	const neighbour = (index, step) => {
		let next = index + step;
		while (matches[next]?.[4]) next += step;
		return matches[next]?.[0];
	};
	return matches.map((current, index) => {
		const [text, quoted, number, identifier, whitespace] = current;
		if (quoted) return [neighbour(index, 1) === ":" ? "property" : "string", text];
		if (number) return ["number", text];
		if (whitespace) return ["", text];
		if (identifier) {
			const before = neighbour(index, -1);
			const after = neighbour(index, 1);
			if (LITERALS.has(identifier)) return ["number", text];
			if (TWIG_KEYWORDS.has(identifier) && before !== ".") return ["keyword", text];
			if (after === ":") return ["property", text];
			if (before === "|" || after === "(") return ["function", text];
			return ["", text];
		}
		return [current[6] ? "" : "punctuation", text];
	});
};
var lexHtml = (code, state = {
	inTag: false,
	quote: ""
}) => {
	const tokens = [];
	const pattern = /(<!--[\s\S]*?-->)|(<\/?|<!)([\w-]+)|(\/?>)|([\w:@.-]+)(?==)|("[^"]*"|'[^']*'|["'])|(=)|(\s+|[^<>="'\s]+|[\s\S])/gy;
	let match;
	if (state.quote) {
		const end = code.indexOf(state.quote);
		if (end === -1) return [["string", code]];
		tokens.push(["string", code.slice(0, end + 1)]);
		state.quote = "";
		pattern.lastIndex = end + 1;
	}
	while (match = pattern.exec(code)) {
		const [text, comment, open, tagName, close, attribute, quoted, equals] = match;
		if (comment) tokens.push(["comment", text]);
		else if (open) {
			tokens.push(["delimiter", open], ["keyword", tagName]);
			state.inTag = true;
		} else if (close && state.inTag) {
			tokens.push(["delimiter", close]);
			state.inTag = false;
		} else if (attribute && state.inTag) tokens.push(["property", attribute]);
		else if (quoted && state.inTag) {
			if (quoted.length === 1) {
				tokens.push(["string", code.slice(match.index)]);
				state.quote = quoted;
				break;
			}
			tokens.push(["string", quoted]);
		} else if (equals && state.inTag) tokens.push(["punctuation", equals]);
		else tokens.push(["", text]);
	}
	return tokens;
};
/** Twig regions inside HTML. The HTML between regions keeps its in-tag state, so attribute values split by `{{ }}` still read as strings. */
var lexTwig = (code) => {
	const tokens = [];
	const state = {
		inTag: false,
		quote: ""
	};
	const pattern = /\{#[\s\S]*?#\}|(\{[{%][-~]?)([\s\S]*?)([-~]?[}%]\})/g;
	let last = 0;
	let match;
	while (match = pattern.exec(code)) {
		tokens.push(...lexHtml(code.slice(last, match.index), state));
		if (match[0].startsWith("{#")) tokens.push(["comment", match[0]]);
		else tokens.push(["delimiter", match[1]], ...lexExpression(match[2]), ["delimiter", match[3]]);
		last = pattern.lastIndex;
	}
	tokens.push(...lexHtml(code.slice(last), state));
	return tokens;
};
/** Commands, flags, quoted strings and comments. The word after a line start, `&&`, `||`, `|` or `;` is a command. */
var lexShell = (code) => {
	const tokens = [];
	const pattern = /(#[^\n]*)|("(?:\\.|[^"\\])*"|'[^']*')|(\n)|([ \t]+)|(&&|\|\||[|;])|(--?[\w-]+)|([^\s"'|;&#]+|[\s\S])/gy;
	let expectCommand = true;
	let match;
	while (match = pattern.exec(code)) {
		const [text, comment, quoted, newline, space, operator, flag] = match;
		if (comment && (tokens.length === 0 || /\s$/.test(tokens[tokens.length - 1][1]))) tokens.push(["comment", text]);
		else if (quoted) {
			tokens.push(["string", text]);
			expectCommand = false;
		} else if (newline || space) {
			tokens.push(["", text]);
			expectCommand ||= Boolean(newline);
		} else if (operator) {
			tokens.push(["punctuation", text]);
			expectCommand = true;
		} else if (flag && !expectCommand) tokens.push(["property", text]);
		else {
			tokens.push([expectCommand ? "keyword" : "", text]);
			expectCommand = false;
		}
	}
	return tokens;
};
/** A request line such as `GET /path?a=1&b=2`. Query names are properties and values strings. Later lines stay plain. */
var lexHttp = (code) => {
	const newline = code.indexOf("\n");
	const first = newline === -1 ? code : code.slice(0, newline);
	const rest = newline === -1 ? "" : code.slice(newline);
	const request = /^(\s*)([A-Z]+)(\s+)(\S*)([\s\S]*)$/.exec(first);
	if (!request) return [["", code]];
	const [, lead, method, gap, target, tail] = request;
	const [path, query] = target.split(/\?(.*)/s);
	const tokens = [
		["", lead],
		["keyword", method],
		["", gap],
		["", path]
	];
	if (query !== void 0) {
		tokens.push(["punctuation", "?"]);
		query.split("&").forEach((pair, index) => {
			if (index > 0) tokens.push(["punctuation", "&"]);
			const equals = pair.indexOf("=");
			if (equals === -1) tokens.push(["property", pair]);
			else tokens.push(["property", pair.slice(0, equals)], ["punctuation", "="], ["string", pair.slice(equals + 1)]);
		});
	}
	tokens.push(["", tail + rest]);
	return tokens;
};
var LEXERS = {
	twig: lexTwig,
	html: (code) => lexHtml(code),
	json: lexExpression,
	shell: lexShell,
	http: lexHttp,
	text: (code) => [["", code]]
};
/** Splits code into tokens for `language`. Unknown languages show as plain text. */
function tokenizeCode(code, language) {
	return (LEXERS[language] ?? LEXERS.text)(code.replace(/\r\n?/g, "\n")).filter(([, text]) => text !== "");
}
/** Splits highlighted code into lines, each with its own tokens and leading indent. */
function highlightCode(code, language) {
	const lines = [[]];
	for (const [role, text] of tokenizeCode(code, language)) text.split("\n").forEach((part, index) => {
		if (index > 0) lines.push([]);
		if (part) lines[lines.length - 1].push([role, part]);
	});
	return lines.map((tokens) => {
		return {
			indent: [.../^[ \t]*/.exec(tokens.map(([, text]) => text).join(""))?.[0] ?? ""].reduce((width, char) => width + (char === "	" ? 4 : 1), 0),
			tokens
		};
	});
}
//#endregion
//#region src/components/code-block/pk-code-block.styles.ts
var pkCodeBlockStyles = css`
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
//#endregion
//#region src/components/code-block/pk-code-block.ts
var ICONS = {
	idle: renderIconHtml(icons_exports.copy),
	copied: renderIconHtml(icons_exports.check),
	failed: renderIconHtml(icons_exports.circleExclamation)
};
var RESULT_MS = 2e3;
/** Platform copy shortcut for the failure hint, so it matches the keys the person has. */
function copyShortcut() {
	const platform = navigator.userAgentData?.platform ?? navigator.platform ?? "";
	return /mac|iphone|ipad|ipod/i.test(platform) ? "⌘C" : "Ctrl+C";
}
/**
* Text content as written between the tags, without the blank lines around it or the indent every line shares,
* which usually comes from the surrounding markup.
*/
function normaliseTextContent(text) {
	const lines = text.replace(/\r\n?/g, "\n").replace(/^(?:[ \t]*\n)+/, "").replace(/\s+$/, "").split("\n");
	const indents = lines.filter((line) => line.trim()).map((line) => /^[ \t]*/.exec(line)?.[0].length ?? 0);
	const shared = indents.length ? Math.min(...indents) : 0;
	return lines.map((line) => line.slice(Math.min(shared, /^[ \t]*/.exec(line)?.[0].length ?? 0))).join("\n");
}
var PkCodeBlock = class PkCodeBlock extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.code = "";
		this.language = "text";
		this.appearance = "dark";
		this.wrap = false;
		this.label = "";
		this.maxHeight = "";
		this.hideCopy = false;
		this.regionLabel = "Code";
		this.copyLabel = "Copy";
		this.copiedLabel = "Copied";
		this.copyFailedLabel = "";
		this.copyState = "idle";
		this.textContentCode = "";
		this.hasMore = false;
		this.lines = [];
		this.linesKey = "";
		this.textObserver = new MutationObserver(() => this.readTextContent());
		this.resizeObserver = new ResizeObserver(() => this.updateOverflow());
		this.updateOverflow = () => {
			const scroll = this.scrollRegion;
			this.hasMore = Boolean(scroll && !this.wrap && scroll.scrollLeft + scroll.clientWidth < scroll.scrollWidth - 1);
		};
	}
	static {
		this.styles = pkCodeBlockStyles;
	}
	/** The code this block shows and copies. */
	get value() {
		return this.code || this.textContentCode;
	}
	connectedCallback() {
		super.connectedCallback();
		this.readTextContent();
		this.textObserver.observe(this, {
			characterData: true,
			childList: true,
			subtree: true
		});
	}
	disconnectedCallback() {
		this.textObserver.disconnect();
		this.resizeObserver.disconnect();
		window.clearTimeout(this.resultTimer);
		super.disconnectedCallback();
	}
	firstUpdated() {
		const scroll = this.scrollRegion;
		if (scroll) this.resizeObserver.observe(scroll);
	}
	updated(changed) {
		if (changed.has("code") || changed.has("wrap") || changed.has("language") || changed.has("textContentCode")) this.updateOverflow();
	}
	/** Copies the code, then shows the result on the button for two seconds. */
	async copy() {
		const value = this.value;
		window.clearTimeout(this.resultTimer);
		try {
			if (!value) throw new Error("Nothing to copy.");
			await copyToClipboard(value);
			this.copyState = "copied";
			this.dispatchEvent(new PkCopyEvent(value));
		} catch {
			this.copyState = "failed";
			this.selectCode();
			this.dispatchEvent(new PkCopyErrorEvent());
		}
		this.resultTimer = window.setTimeout(() => {
			this.copyState = "idle";
		}, RESULT_MS);
	}
	get scrollRegion() {
		return this.renderRoot.querySelector(".scroll");
	}
	readTextContent() {
		this.textContentCode = normaliseTextContent(this.textContent ?? "");
	}
	/** Selects the code so it can be copied from the keyboard when the clipboard isn't available. */
	selectCode() {
		const code = this.renderRoot.querySelector("code");
		const selection = window.getSelection();
		if (!code || !selection) return;
		const range = document.createRange();
		range.selectNodeContents(code);
		selection.removeAllRanges();
		selection.addRange(range);
	}
	get highlightedLines() {
		const key = `${this.language}\u0000${this.value}`;
		if (key !== this.linesKey) {
			this.linesKey = key;
			this.lines = highlightCode(this.value, this.language);
		}
		return this.lines;
	}
	renderCopyButton() {
		if (this.hideCopy) return nothing;
		const failedLabel = this.copyFailedLabel || `Press ${copyShortcut()}`;
		const text = (this.copyState === "copied" ? this.copiedLabel : this.copyState === "failed" ? failedLabel : "") || (this.label ? this.copyLabel : "");
		return html`<button
            part="copy-button"
            class="copy copy--${this.copyState}"
            type="button"
            aria-label=${this.copyLabel}
            title=${this.copyLabel}
            @click=${this.copy}
        >${unsafeHTML(ICONS[this.copyState])}${text ? html`<span class="copy-text" aria-hidden="true">${text}</span>` : nothing}</button>`;
	}
	render() {
		const announcement = this.copyState === "copied" ? this.copiedLabel : this.copyState === "failed" ? this.copyFailedLabel || `Press ${copyShortcut()}` : "";
		const hasHeader = Boolean(this.label);
		const style = this.maxHeight ? `max-height: ${this.maxHeight}` : nothing;
		return html`<div part="base" class="base ${hasHeader ? "has-header" : ""} ${this.hasMore ? "has-more" : ""}">
            ${hasHeader ? html`<div part="header" class="header"><span part="label" class="label">${this.label}</span>${this.renderCopyButton()}</div>` : nothing}
            <div
                part="scroll"
                class="scroll"
                tabindex="0"
                role="region"
                aria-label=${this.label || this.regionLabel}
                style=${style}
                @scroll=${this.updateOverflow}
            ><pre part="code" class="code ${hasHeader || this.hideCopy ? "" : "has-copy"}"><code>${this.highlightedLines.map((line) => html`<span class="line" style="--pk-code-block-indent: ${line.indent}ch">${line.tokens.map(([role, text]) => role ? html`<span class="t-${role}">${text}</span>` : text)}</span>`)}</code></pre></div>
            ${hasHeader ? nothing : this.renderCopyButton()}
            <div class="fade" aria-hidden="true"></div>
            <span class="sr-only" role="status">${announcement}</span>
        </div>`;
	}
};
__decorate([property()], PkCodeBlock.prototype, "code", void 0);
__decorate([property({ reflect: true })], PkCodeBlock.prototype, "language", void 0);
__decorate([property({ reflect: true })], PkCodeBlock.prototype, "appearance", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkCodeBlock.prototype, "wrap", void 0);
__decorate([property()], PkCodeBlock.prototype, "label", void 0);
__decorate([property({ attribute: "max-height" })], PkCodeBlock.prototype, "maxHeight", void 0);
__decorate([property({
	type: Boolean,
	attribute: "hide-copy",
	reflect: true
})], PkCodeBlock.prototype, "hideCopy", void 0);
__decorate([property({ attribute: "region-label" })], PkCodeBlock.prototype, "regionLabel", void 0);
__decorate([property({ attribute: "copy-label" })], PkCodeBlock.prototype, "copyLabel", void 0);
__decorate([property({ attribute: "copied-label" })], PkCodeBlock.prototype, "copiedLabel", void 0);
__decorate([property({ attribute: "copy-failed-label" })], PkCodeBlock.prototype, "copyFailedLabel", void 0);
__decorate([state()], PkCodeBlock.prototype, "copyState", void 0);
__decorate([state()], PkCodeBlock.prototype, "textContentCode", void 0);
__decorate([state()], PkCodeBlock.prototype, "hasMore", void 0);
PkCodeBlock = __decorate([customElement("pk-code-block")], PkCodeBlock);
//#endregion
export { highlightCode as n, tokenizeCode as r, PkCodeBlock as t };

//# sourceMappingURL=pk-code-block-D7Cz67kE.js.map