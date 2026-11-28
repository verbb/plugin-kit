/** Languages `pk-code-block` highlights. `text` shows the code without highlighting. */
export type PkCodeBlockLanguage = 'twig' | 'html' | 'json' | 'shell' | 'http' | 'text';
/** Syntax roles, each coloured by a `--pk-syntax-*` custom property. An empty role is plain text. */
export type PkCodeTokenRole = '' | 'keyword' | 'string' | 'property' | 'number' | 'function' | 'delimiter' | 'punctuation' | 'comment';
export type PkCodeToken = readonly [role: PkCodeTokenRole, text: string];
export interface PkCodeLine {
    /** Leading whitespace width in characters, with tabs counted as 4. Wrapped lines hang past it. */
    indent: number;
    tokens: PkCodeToken[];
}
/** Splits code into tokens for `language`. Unknown languages show as plain text. */
export declare function tokenizeCode(code: string, language: string): PkCodeToken[];
/** Splits highlighted code into lines, each with its own tokens and leading indent. */
export declare function highlightCode(code: string, language: string): PkCodeLine[];
//# sourceMappingURL=highlight.d.ts.map