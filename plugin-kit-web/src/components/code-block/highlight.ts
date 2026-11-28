/** Languages `pk-code-block` highlights. `text` shows the code without highlighting. */
export type PkCodeBlockLanguage = 'twig' | 'html' | 'json' | 'shell' | 'http' | 'text';

/** Syntax roles, each coloured by a `--pk-syntax-*` custom property. An empty role is plain text. */
export type PkCodeTokenRole =
    | ''
    | 'keyword'
    | 'string'
    | 'property'
    | 'number'
    | 'function'
    | 'delimiter'
    | 'punctuation'
    | 'comment';

export type PkCodeToken = readonly [role: PkCodeTokenRole, text: string];

export interface PkCodeLine {
    /** Leading whitespace width in characters, with tabs counted as 4. Wrapped lines hang past it. */
    indent: number;
    tokens: PkCodeToken[];
}

const TWIG_KEYWORDS = new Set([
    'and', 'as', 'autoescape', 'block', 'do', 'else', 'elseif', 'embed', 'endautoescape', 'endblock', 'endembed',
    'endfor', 'endif', 'endmacro', 'endpaginate', 'endset', 'endwith', 'extends', 'for', 'from', 'if', 'import',
    'in', 'include', 'is', 'macro', 'not', 'only', 'or', 'paginate', 'set', 'with',
]);
const LITERALS = new Set(['true', 'false', 'null', 'none']);

type Lexer = (code: string) => PkCodeToken[];

/**
 * Twig expressions and JSON share one lexer. Identifiers are classified by their neighbours, so `key:` is a
 * property, `name(` or `|name` a function, and a quoted string before `:` is a JSON key.
 */
const lexExpression: Lexer = (code) => {
    const pattern =
        /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)|(\s+)|(\?\?|[^\s\w'"])|([\s\S])/gy;
    const matches: RegExpExecArray[] = [];
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(code))) {
        matches.push(match);
    }

    // Nearest neighbour that isn't whitespace, in either direction.
    const neighbour = (index: number, step: 1 | -1): string | undefined => {
        let next = index + step;

        while (matches[next]?.[4]) {
            next += step;
        }

        return matches[next]?.[0];
    };

    return matches.map((current, index): PkCodeToken => {
        const [text, quoted, number, identifier, whitespace] = current;

        if (quoted) {
            return [neighbour(index, 1) === ':' ? 'property' : 'string', text];
        }

        if (number) {
            return ['number', text];
        }

        if (whitespace) {
            return ['', text];
        }

        if (identifier) {
            const before = neighbour(index, -1);
            const after = neighbour(index, 1);

            if (LITERALS.has(identifier)) {
                return ['number', text];
            }

            if (TWIG_KEYWORDS.has(identifier) && before !== '.') {
                return ['keyword', text];
            }

            if (after === ':') {
                return ['property', text];
            }

            if (before === '|' || after === '(') {
                return ['function', text];
            }

            return ['', text];
        }

        // A lone quote has no closing partner, so it stays plain rather than colouring the rest of the line.
        return [current[6] ? '' : 'punctuation', text];
    });
};

/**
 * Carries the lexer's place across HTML chunks separated by Twig regions, so `href="{{ url }}"` still reads as one
 * attribute value: whether it's inside a tag, and the quote of an attribute value left open.
 */
interface HtmlState {
    inTag: boolean;
    quote: string;
}

const lexHtml = (code: string, state: HtmlState = { inTag: false, quote: '' }): PkCodeToken[] => {
    const tokens: PkCodeToken[] = [];
    const pattern =
        /(<!--[\s\S]*?-->)|(<\/?|<!)([\w-]+)|(\/?>)|([\w:@.-]+)(?==)|("[^"]*"|'[^']*'|["'])|(=)|(\s+|[^<>="'\s]+|[\s\S])/gy;
    let match: RegExpExecArray | null;

    // Finish an attribute value that a Twig region interrupted.
    if (state.quote) {
        const end = code.indexOf(state.quote);

        if (end === -1) {
            return [['string', code]];
        }

        tokens.push(['string', code.slice(0, end + 1)]);
        state.quote = '';
        pattern.lastIndex = end + 1;
    }

    while ((match = pattern.exec(code))) {
        const [text, comment, open, tagName, close, attribute, quoted, equals] = match;

        if (comment) {
            tokens.push(['comment', text]);
        } else if (open) {
            tokens.push(['delimiter', open], ['keyword', tagName]);
            state.inTag = true;
        } else if (close && state.inTag) {
            tokens.push(['delimiter', close]);
            state.inTag = false;
        } else if (attribute && state.inTag) {
            tokens.push(['property', attribute]);
        } else if (quoted && state.inTag) {
            if (quoted.length === 1) {
                // The value continues past this chunk, so the rest of it is string up to the next Twig region.
                tokens.push(['string', code.slice(match.index)]);
                state.quote = quoted;
                break;
            }

            tokens.push(['string', quoted]);
        } else if (equals && state.inTag) {
            tokens.push(['punctuation', equals]);
        } else {
            tokens.push(['', text]);
        }
    }

    return tokens;
};

/** Twig regions inside HTML. The HTML between regions keeps its in-tag state, so attribute values split by `{{ }}` still read as strings. */
const lexTwig: Lexer = (code) => {
    const tokens: PkCodeToken[] = [];
    const state: HtmlState = { inTag: false, quote: '' };
    const pattern = /\{#[\s\S]*?#\}|(\{[{%][-~]?)([\s\S]*?)([-~]?[}%]\})/g;
    let last = 0;
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(code))) {
        tokens.push(...lexHtml(code.slice(last, match.index), state));

        if (match[0].startsWith('{#')) {
            tokens.push(['comment', match[0]]);
        } else {
            tokens.push(['delimiter', match[1]], ...lexExpression(match[2]), ['delimiter', match[3]]);
        }

        last = pattern.lastIndex;
    }

    tokens.push(...lexHtml(code.slice(last), state));

    return tokens;
};

/** Commands, flags, quoted strings and comments. The word after a line start, `&&`, `||`, `|` or `;` is a command. */
const lexShell: Lexer = (code) => {
    const tokens: PkCodeToken[] = [];
    const pattern =
        /(#[^\n]*)|("(?:\\.|[^"\\])*"|'[^']*')|(\n)|([ \t]+)|(&&|\|\||[|;])|(--?[\w-]+)|([^\s"'|;&#]+|[\s\S])/gy;
    let expectCommand = true;
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(code))) {
        const [text, comment, quoted, newline, space, operator, flag] = match;

        if (comment && (tokens.length === 0 || /\s$/.test(tokens[tokens.length - 1][1]))) {
            tokens.push(['comment', text]);
        } else if (quoted) {
            tokens.push(['string', text]);
            expectCommand = false;
        } else if (newline || space) {
            tokens.push(['', text]);
            expectCommand ||= Boolean(newline);
        } else if (operator) {
            tokens.push(['punctuation', text]);
            expectCommand = true;
        } else if (flag && !expectCommand) {
            tokens.push(['property', text]);
        } else {
            tokens.push([expectCommand ? 'keyword' : '', text]);
            expectCommand = false;
        }
    }

    return tokens;
};

/** A request line such as `GET /path?a=1&b=2`. Query names are properties and values strings. Later lines stay plain. */
const lexHttp: Lexer = (code) => {
    const newline = code.indexOf('\n');
    const first = newline === -1 ? code : code.slice(0, newline);
    const rest = newline === -1 ? '' : code.slice(newline);
    const request = /^(\s*)([A-Z]+)(\s+)(\S*)([\s\S]*)$/.exec(first);

    if (!request) {
        return [['', code]];
    }

    const [, lead, method, gap, target, tail] = request;
    const [path, query] = target.split(/\?(.*)/s);
    const tokens: PkCodeToken[] = [['', lead], ['keyword', method], ['', gap], ['', path]];

    if (query !== undefined) {
        tokens.push(['punctuation', '?']);
        query.split('&').forEach((pair, index) => {
            if (index > 0) {
                tokens.push(['punctuation', '&']);
            }

            const equals = pair.indexOf('=');

            if (equals === -1) {
                tokens.push(['property', pair]);
            } else {
                tokens.push(['property', pair.slice(0, equals)], ['punctuation', '='], ['string', pair.slice(equals + 1)]);
            }
        });
    }

    tokens.push(['', tail + rest]);

    return tokens;
};

const LEXERS: Record<PkCodeBlockLanguage, Lexer> = {
    twig: lexTwig,
    html: (code) => lexHtml(code),
    json: lexExpression,
    shell: lexShell,
    http: lexHttp,
    text: (code) => [['', code]],
};

/** Splits code into tokens for `language`. Unknown languages show as plain text. */
export function tokenizeCode(code: string, language: string): PkCodeToken[] {
    const lexer = LEXERS[language as PkCodeBlockLanguage] ?? LEXERS.text;

    return lexer(code.replace(/\r\n?/g, '\n')).filter(([, text]) => text !== '');
}

/** Splits highlighted code into lines, each with its own tokens and leading indent. */
export function highlightCode(code: string, language: string): PkCodeLine[] {
    const lines: PkCodeToken[][] = [[]];

    for (const [role, text] of tokenizeCode(code, language)) {
        text.split('\n').forEach((part, index) => {
            if (index > 0) {
                lines.push([]);
            }

            if (part) {
                lines[lines.length - 1].push([role, part]);
            }
        });
    }

    return lines.map((tokens) => {
        const leading = /^[ \t]*/.exec(tokens.map(([, text]) => text).join(''))?.[0] ?? '';

        return {
            indent: [...leading].reduce((width, char) => width + (char === '\t' ? 4 : 1), 0),
            tokens,
        };
    });
}
