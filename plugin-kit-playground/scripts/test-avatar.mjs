import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(playground);
const built = process.env.TEST_BUILT === '1';
const server = await createServer({
    configFile: false,
    root: playground,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/avatar.html'] },
    resolve: {
        alias: [
            {
                find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
                replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
            },
            { find: /^@verbb\/plugin-kit-web$/, replacement: `${repo}/plugin-kit-web/${built ? 'dist/index.js' : 'src/index.ts'}` },
        ],
    },
});

const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const rgb = (hex) => `rgb(${[1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)).join(', ')})`;

try {
    await server.listen();
    const browser = await chromium.launch({ headless: true });

    try {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto(`${server.resolvedUrls.local[0]}tests/avatar.html`);
        await page.locator('body[data-ready="true"]').waitFor();

        const show = (markup) =>
            page.evaluate(async (markup) => {
                const fixture = document.getElementById('fixture');
                fixture.innerHTML = markup;
                await fixture.firstElementChild.updateComplete;
            }, markup);
        const read = () =>
            page.evaluate(async () => {
                const host = document.querySelector('#fixture pk-avatar');
                await host.updateComplete;
                const base = host.shadowRoot.querySelector('.base');
                const style = getComputedStyle(base);
                const box = host.getBoundingClientRect();
                return {
                    style: base.dataset.style, text: base.textContent.trim(), background: style.backgroundColor, color: style.color,
                    shadow: style.boxShadow, fontSize: style.fontSize, width: box.width, height: box.height,
                    hidden: base.getAttribute('aria-hidden'), photo: Boolean(base.querySelector('img')),
                };
            });

        const design = await page.evaluate(() => ({
            colors: window.kit.colors, styles: window.kit.styles, sizes: window.kit.sizes, defaultSize: window.kit.defaultSize,
        }));

        // The published copy is what Verbb Base builds its server-rendered avatar from.
        assert.deepEqual(JSON.parse(await readFile(`${repo}/plugin-kit-web/avatars/avatar.json`, 'utf8')), design);

        // White initials are readable on every colour, and each user ID keeps its place in the palette.
        for (const [index, color] of design.colors.entries()) {
            assert.ok(1.05 / (luminance(color) + 0.05) >= 4.5, `${color} needs a contrast of 4.5:1 with white.`);
            await show(`<pk-avatar full-name="Alex Morgan" user-id="${index + 16}"></pk-avatar>`);
            const avatar = await read();
            assert.equal(avatar.style, 'filled');
            assert.equal(avatar.background, rgb(color));
            assert.equal(avatar.color, 'rgb(255, 255, 255)');
        }

        // No usable ID means no account.
        for (const attribute of ['', 'user-id', 'user-id=""', 'user-id="0"', 'user-id="-8"', 'user-id="guest"']) {
            await show(`<pk-avatar full-name="Jordan Price" ${attribute}></pk-avatar>`);
            const avatar = await read();
            assert.equal(avatar.style, 'outlined', attribute);
            assert.equal(avatar.background, 'rgb(255, 255, 255)');
            assert.match(avatar.shadow, /inset/);
            assert.equal(avatar.text, 'JP');
            assert.equal(avatar.hidden, 'true');
        }

        // Sizes, with 32px by default and for a size that doesn't exist.
        for (const [size, { fontSize }] of [...Object.entries(design.sizes), ['', design.sizes[32]], ['40', design.sizes[32]]]) {
            const expected = size === '' || size === '40' ? 32 : Number(size);
            await show(`<div style="display:flex;width:4px"><pk-avatar full-name="Alex Morgan" ${size && `size="${size}"`}></pk-avatar></div>`);
            const avatar = await read();
            assert.deepEqual([avatar.width, avatar.height, avatar.fontSize], [expected, expected, `${fontSize}px`], `size ${size}`);
        }

        const initials = (name) => page.evaluate((name) => window.kit.initials(name), name);
        for (const [name, expected] of [
            ['Alex Morgan', 'AM'], ['  mary  wells watson ', 'MW'], ['Cher', 'C'], ['sam@example.test', 'S'], ['élodie øst', 'ÉØ'],
            ['王 小明', '王小'], ['𝒜da 𝒷ee', '𝒜𝒷'], ['0 zero', '0Z'], ['', '?'], ['   ', '?'], [null, '?'],
        ]) assert.equal(await initials(name), expected, String(name));
        await show('<pk-avatar full-name="Alex Morgan" initials="XY"></pk-avatar>');
        assert.equal((await read()).text, 'XY');

        // A photo replaces the initials, a broken one gives them back, and a new photo gets its own chance.
        const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
        await show(`<pk-avatar full-name="Mia Chen" user-id="3" photo="${png}"></pk-avatar>`);
        assert.equal((await read()).photo, true);
        await page.evaluate(() => { document.querySelector('#fixture pk-avatar').photo = 'data:image/png;base64,broken'; });
        await page.waitForFunction(() => !document.querySelector('#fixture pk-avatar').shadowRoot.querySelector('img'));
        const fallback = await read();
        assert.deepEqual([fallback.style, fallback.text, fallback.background], ['filled', 'MC', rgb(design.colors[3])]);
        await page.evaluate((png) => { document.querySelector('#fixture pk-avatar').photo = png; }, png);
        assert.equal((await read()).photo, true);

        // Icons win over a person, whether named or slotted, including one slotted later.
        await show('<pk-avatar icon="gear" user-id="3" full-name="API"></pk-avatar>');
        assert.deepEqual([(await read()).style, (await read()).text], ['icon', '']);
        await show('<pk-avatar full-name="API"></pk-avatar>');
        await page.evaluate(() => { document.querySelector('#fixture pk-avatar').innerHTML = '<svg slot="icon"></svg>'; });
        await page.waitForFunction(() => document.querySelector('#fixture pk-avatar').shadowRoot.querySelector('.base').dataset.style === 'icon');

        // Its styles come with it into a table cell, inside another shadow root.
        const cell = page.locator('#table pk-avatar .base');
        await cell.waitFor();
        assert.equal(await cell.evaluate((base) => getComputedStyle(base).backgroundColor), rgb(design.colors[4]));

        await page.emulateMedia({ forcedColors: 'active' });
        await show('<pk-avatar full-name="Alex Morgan" user-id="1"></pk-avatar>');
        assert.equal(await page.locator('#fixture .base').evaluate((base) => getComputedStyle(base).borderTopWidth), '1px');

        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
    }
} finally {
    await server.close();
}
console.log('Avatar passed.');
