import { css } from 'lit';
import type { PkStatusVariant } from './pk-status.js';

/**
 * Tint family for each status or named colour. StatusLabel and Badge share this table
 * so a status value gives the same tinted background and text colour in both.
 */
const statusTones: Record<PkStatusVariant, string> = {
    red: 'red',
    orange: 'orange',
    amber: 'amber',
    yellow: 'yellow',
    lime: 'lime',
    green: 'green',
    emerald: 'emerald',
    teal: 'teal',
    cyan: 'cyan',
    sky: 'sky',
    blue: 'blue',
    indigo: 'indigo',
    violet: 'violet',
    purple: 'purple',
    fuchsia: 'fuchsia',
    pink: 'pink',
    rose: 'rose',
    gray: 'gray',
    white: 'white',
    black: 'black',
    all: 'gray',
    on: 'teal',
    live: 'teal',
    active: 'teal',
    enabled: 'teal',
    off: 'red',
    suspended: 'red',
    expired: 'red',
    warning: 'amber',
    pending: 'orange',
    turquoise: 'teal',
    light: 'gray',
    grey: 'gray',
    disabled: 'gray',
    inactive: 'gray',
};

/** Whether a value is a status or named colour that `pk-status` can draw. */
export function isKnownStatus(status: string): status is PkStatusVariant {
    return Object.hasOwn(statusTones, status);
}

/** Tint family for a status, falling back to neutral gray for unknown values. */
export function resolveStatusTone(status: string): string {
    return isKnownStatus(status) ? statusTones[status] : 'gray';
}

/**
 * Sets `--_text` and `--_tint` on `.base[data-tone]`. Gray has no rule here: each component
 * defines its own neutral defaults on `.base` so its neutral-tint custom property applies.
 * A white dot gets a hairline ring so it stays visible on the pale tint.
 */
export const statusToneStyles = css`
    .base[data-tone='red'] {
        --_text: var(--pk-color-red-900);
        --_tint: var(--pk-color-red-600);
    }
    .base[data-tone='orange'] {
        --_text: var(--pk-color-orange-900);
        --_tint: var(--pk-color-orange-400);
    }
    .base[data-tone='amber'] {
        --_text: var(--pk-color-amber-900);
        --_tint: var(--pk-color-amber-500);
    }
    .base[data-tone='yellow'] {
        --_text: var(--pk-color-yellow-900);
        --_tint: var(--pk-color-yellow-500);
    }
    .base[data-tone='lime'] {
        --_text: var(--pk-color-lime-900);
        --_tint: var(--pk-color-lime-500);
    }
    .base[data-tone='green'] {
        --_text: var(--pk-color-green-900);
        --_tint: var(--pk-color-green-500);
    }
    .base[data-tone='emerald'] {
        --_text: var(--pk-color-emerald-900);
        --_tint: var(--pk-color-emerald-500);
    }
    .base[data-tone='teal'] {
        --_text: var(--pk-color-teal-900);
        --_tint: var(--pk-color-teal-550);
    }
    .base[data-tone='cyan'] {
        --_text: var(--pk-color-cyan-900);
        --_tint: var(--pk-color-cyan-500);
    }
    .base[data-tone='sky'] {
        --_text: var(--pk-color-sky-900);
        --_tint: var(--pk-color-sky-500);
    }
    .base[data-tone='blue'] {
        --_text: var(--pk-color-blue-900);
        --_tint: var(--pk-color-blue-500);
    }
    .base[data-tone='indigo'] {
        --_text: var(--pk-color-indigo-900);
        --_tint: var(--pk-color-indigo-500);
    }
    .base[data-tone='violet'] {
        --_text: var(--pk-color-violet-900);
        --_tint: var(--pk-color-violet-500);
    }
    .base[data-tone='purple'] {
        --_text: var(--pk-color-purple-900);
        --_tint: var(--pk-color-purple-500);
    }
    .base[data-tone='fuchsia'] {
        --_text: var(--pk-color-fuchsia-900);
        --_tint: var(--pk-color-fuchsia-500);
    }
    .base[data-tone='pink'] {
        --_text: var(--pk-color-pink-900);
        --_tint: var(--pk-color-pink-500);
    }
    .base[data-tone='rose'] {
        --_text: var(--pk-color-rose-900);
        --_tint: var(--pk-color-rose-500);
    }
    .base[data-tone='white'] {
        --_text: var(--pk-color-black);
        --_tint: var(--pk-color-gray-500);
    }
    .base[data-tone='black'] {
        --_text: var(--pk-color-black);
        --_tint: var(--pk-color-gray-1000);
    }
    .base[data-indicator='white'] pk-status::part(base) {
        box-shadow: inset 0 0 0 1px var(--pk-color-gray-300);
    }
`;
