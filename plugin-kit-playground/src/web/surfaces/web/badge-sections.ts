import '@verbb/plugin-kit-web/components/badge.js';

import type { PlaygroundSectionRendererMap } from '../../../catalog/types.js';

const craftColours = ['green', 'orange', 'red', 'blue', 'gray'] as const;

const namedColours = [
    'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky',
    'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'gray', 'white', 'black',
] as const;

const semanticStatuses = ['active', 'enabled', 'pending', 'warning', 'off', 'expired', 'disabled', 'inactive'] as const;

const markerIcons: Record<string, string> = {
    green: 'circle-check',
    orange: 'clock',
    red: 'triangle-exclamation',
    blue: 'circle-info',
    gray: 'lock',
};

function fill(preview: HTMLElement, markup: string): void {
    const wrap = document.createElement('div');
    wrap.style.display = 'grid';
    wrap.style.gap = '1rem';
    wrap.innerHTML = markup;
    preview.append(wrap);
}

function row(content: string): string {
    return `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">${content}</div>`;
}

function capitalise(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Web component previews — one function per section id from badgePlaygroundSpec. */
export const badgeWebSectionRenderers: PlaygroundSectionRendererMap = {
    matrix(preview) {
        const rows: string[] = [];

        for (const shape of ['round', 'square']) {
            for (const marker of ['dot', 'icon', 'none']) {
                rows.push(row(craftColours.map((colour) => {
                    const icon = marker === 'icon' ? ` icon="${markerIcons[colour]}"` : '';

                    return `<pk-badge variant="${colour}" marker="${marker}" shape="${shape}"${icon}>${capitalise(colour)} ${marker}</pk-badge>`;
                }).join('')));
            }
        }

        fill(preview, rows.join(''));
    },

    reference(preview) {
        fill(preview, `
            ${row(`
                <pk-badge variant="red" marker="dot" uppercase>2 failed to index</pk-badge>
                <pk-badge variant="green" marker="dot" uppercase>Up to date</pk-badge>
                <pk-badge variant="orange" marker="dot" uppercase>Deleted field</pk-badge>
                <pk-badge variant="blue" marker="dot" uppercase>Building 40%</pk-badge>
            `)}
            ${row(`
                <pk-badge variant="orange" marker="icon" icon="clock">2 waiting</pk-badge>
                <pk-badge variant="orange" marker="icon" icon="triangle-exclamation">Deleted field</pk-badge>
                <pk-badge variant="red" marker="icon" icon="triangle-exclamation">2 failed to index</pk-badge>
            `)}
        `);
    },

    colours(preview) {
        fill(preview, `
            ${row(namedColours.map((colour) => `<pk-badge variant="${colour}" marker="dot">${capitalise(colour)}</pk-badge>`).join(''))}
            ${row(semanticStatuses.map((status) => `<pk-badge variant="${status}" marker="dot" uppercase>${status}</pk-badge>`).join(''))}
        `);
    },

    interactive(preview) {
        fill(preview, row(`
            <pk-badge variant="red" marker="dot" uppercase button data-playground-badge-button>2 failed to index</pk-badge>
            <pk-badge variant="orange" marker="icon" icon="triangle-exclamation" href="#badge-link">Deleted field</pk-badge>
            <pk-badge variant="blue" shape="square" button data-playground-badge-button>Square button</pk-badge>
            <output data-playground-badge-output style="font-size:13px;color:#596673"></output>
        `));

        const output = preview.querySelector<HTMLOutputElement>('[data-playground-badge-output]');
        let clicks = 0;

        preview.addEventListener('click', (event) => {
            const badge = (event.target as Element).closest('[data-playground-badge-button]');

            if (badge && output) {
                clicks += 1;
                output.textContent = `Clicked ${badge.textContent?.trim()} (${clicks})`;
            }
        });
    },

    wrapping(preview) {
        fill(preview, `
            <div style="display:grid;gap:8px;max-width:220px">
                <pk-badge variant="orange" marker="icon" icon="triangle-exclamation">A field this index reads was deleted, so 4 attributes are empty</pk-badge>
                <pk-badge variant="red" marker="dot" uppercase>3 records failed to index after the last rebuild</pk-badge>
                <pk-badge variant="blue" shape="square">Square badges wrap the same way when they run long</pk-badge>
            </div>
        `);
    },
};
