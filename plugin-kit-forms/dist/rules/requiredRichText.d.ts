/**
 * Required check for TipTap/ProseMirror JSON fields (`validation: 'requiredRichText'`).
 * Empty docs are JSON (`[]` / bare paragraphs), not `''` — handled via `isEmptyValue`.
 */
export declare const requiredRichTextRule: (value: unknown, label: string) => string | null;
//# sourceMappingURL=requiredRichText.d.ts.map