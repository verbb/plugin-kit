import '@verbb/plugin-kit-web/components/avatar.js';

import type { PlaygroundSectionRendererMap } from '../../../catalog/types.js';

const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23c9d8c5' d='M0 0h32v32H0z'/%3E%3Ccircle cx='16' cy='12.5' r='6' fill='%238d6b52'/%3E%3Cpath d='M4 32c1-8 6-11 12-11s11 3 12 11Z' fill='%233f5d73'/%3E%3C/svg%3E";
const sizes = [20, 24, 32, 48] as const;

function row(content: string): string {
    return `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px">${content}</div>`;
}

function person(attributes: string, name: string): string {
    return `<span style="display:inline-flex;align-items:center;gap:8px"><pk-avatar ${attributes}></pk-avatar>${name}</span>`;
}

function fill(preview: HTMLElement, markup: string): void {
    const wrap = document.createElement('div');
    wrap.style.display = 'grid';
    wrap.style.gap = '1rem';
    wrap.innerHTML = markup;
    preview.append(wrap);
}

/** Web component previews — one function per section id from avatarPlaygroundSpec. */
export const avatarWebSectionRenderers: PlaygroundSectionRendererMap = {
    styles(preview) {
        fill(preview, row([
            person(`full-name="Mia Chen" user-id="3" photo="${photo}"`, 'Photo'),
            person('full-name="Alex Morgan" user-id="12"', 'Account'),
            person('full-name="Jordan Price"', 'Guest'),
            person('icon="gear"', 'Not a person'),
        ].join('')));
    },

    sizes(preview) {
        fill(preview, sizes.map((size) => row([
            `<pk-avatar size="${size}" full-name="Mia Chen" photo="${photo}"></pk-avatar>`,
            `<pk-avatar size="${size}" full-name="Alex Morgan" user-id="12"></pk-avatar>`,
            `<pk-avatar size="${size}" full-name="Jordan Price"></pk-avatar>`,
            `<pk-avatar size="${size}" icon="gear"></pk-avatar>`,
            `${size}px`,
        ].join(''))).join(''));
    },

    colours(preview) {
        fill(preview, row(Array.from({ length: 8 }, (_, index) => person(`full-name="Alex Morgan" user-id="${index + 8}"`, `User ${index + 8}`)).join('')));
    },

    names(preview) {
        fill(preview, row([
            person('full-name="Cher" user-id="1"', 'Cher'),
            person('full-name="Mary Wells Watson" user-id="2"', 'Mary Wells Watson'),
            person('full-name="sam@example.test"', 'sam@example.test'),
            person('full-name="王 小明" user-id="4"', '王 小明'),
            person('', 'No name'),
            person('full-name="Lee Grant" user-id="6" photo="data:image/png;base64,broken"', 'Photo that doesn’t load'),
        ].join('')));
    },
};
