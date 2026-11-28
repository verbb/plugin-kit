import { PkStatusVariant } from './pk-status.js';
/** Whether a value is a status or named colour that `pk-status` can draw. */
export declare function isKnownStatus(status: string): status is PkStatusVariant;
/** Tint family for a status, falling back to neutral gray for unknown values. */
export declare function resolveStatusTone(status: string): string;
/**
 * Sets `--_text` and `--_tint` on `.base[data-tone]`. Gray has no rule here: each component
 * defines its own neutral defaults on `.base` so its neutral-tint custom property applies.
 * A white dot gets a hairline ring so it stays visible on the pale tint.
 */
export declare const statusToneStyles: import('lit').CSSResult;
//# sourceMappingURL=status-tones.d.ts.map