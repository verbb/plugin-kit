import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { createServer } from 'vite';

// Control panel dates follow Craft's time zone and short formats, not the browser's. The browser runs in Los Angeles
// while Craft is set to Melbourne, so a date formatted in the wrong zone lands on a different day.
const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(playground);
const built = process.env.TEST_BUILT === '1';
const server = await createServer({
    configFile: false,
    root: playground,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/host-date.html'] },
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
try {
    await server.listen();
    const browser = await chromium.launch({ headless: true });
    try {
        const context = await browser.newContext({ timezoneId: 'America/Los_Angeles', locale: 'en-GB' });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto(`${server.resolvedUrls.local[0]}tests/host-date.html`);
        await page.waitForFunction(() => typeof window.formatHostDateTime === 'function');

        // 7:00 AM on Monday 14 December in Melbourne, which is still Sunday afternoon in Los Angeles.
        const now = '2026-12-13T20:00:00Z';
        const format = (value, style) =>
            page.evaluate(([value, style, now]) => window.formatHostDateTime(value, style, new Date(now)), [value, style, now]);
        const text = async (value, style) => (await format(value, style))?.text;

        // A database string has no zone and is read as UTC: 7:30 PM UTC is 6:30 AM in Melbourne.
        assert.equal(await text('2026-12-13 19:30:00', 'list'), '6:30 AM');
        assert.equal(await text('2026-12-13 19:30:00', 'elapsed'), '30 minutes ago');
        const today = await format('2026-12-13 19:30:00', 'full');
        assert.match(today.text, /^12\/14\/2026, 6:30 AM \S/);
        assert.equal(today.datetime, '2026-12-13T19:30:00.000Z');
        assert.equal((await format('2026-12-13 19:30:00', 'list')).title, today.text);
        assert.equal(await text('2026-12-13 19:30:00', 'day'), '12/14/2026');

        // Days follow Melbourne's midnight, and the word comes from the shared plugin-kit category.
        assert.equal(await text('2026-12-13T12:00:00Z', 'list'), 'Gestern');
        assert.equal(await text('2026-12-13T12:00:00Z', 'elapsed'), 'Gestern');
        assert.equal(await text('2026-12-13T19:00:00Z', 'elapsed'), '1 hour ago');
        assert.equal(await text('2026-12-13T16:00:00Z', 'elapsed'), '4 hours ago');

        // 8:00 AM Friday in Melbourne is Thursday afternoon in Los Angeles.
        assert.equal(await text('2026-12-10T21:00:00Z', 'list'), 'Friday');
        assert.equal(await text('2026-12-10T21:00:00Z', 'elapsed'), '3 days ago');
        assert.equal(await text(Date.parse('2026-12-10T21:00:00Z') / 1000, 'list'), 'Friday');

        // After a week, and for later days, the short date.
        assert.equal(await text('2026-11-30T01:00:00Z', 'list'), '11/30/2026');
        assert.equal(await text('2026-11-30T01:00:00Z', 'elapsed'), '11/30/2026');
        assert.equal(await text('2026-12-20T00:00:00Z', 'list'), '12/20/2026');
        assert.equal(await text('2026-12-20T00:00:00Z', 'elapsed'), '12/20/2026');
        // Later today shows its time, as Craft does.
        assert.equal(await text('2026-12-14T02:15:00Z', 'elapsed'), '1:15 PM');

        assert.equal(await format('', 'list'), null);
        assert.equal(await format('not a date', 'list'), null);

        // The data table uses the list style by default, with the full date as its title.
        const craft = page.locator('#craft');
        await craft.getByRole('cell', { name: 'Recent', exact: true }).waitFor();
        const listed = craft.locator('time').first();
        assert.match(await listed.textContent(), /^\d{1,2}\/\d{1,2}\/\d{4}$/);
        assert.match(await listed.getAttribute('title'), /^\d{1,2}\/\d{1,2}\/\d{4}, \d{1,2}:\d{2} [AP]M \S/);
        assert.match(await listed.getAttribute('datetime'), /^\d{4}-\d{2}-\d{2}T/);
        const full = craft.locator('time').nth(1);
        assert.equal(await full.textContent(), await listed.getAttribute('title'));
        assert.equal(await full.getAttribute('title'), null);

        // An explicit locale, time zone or format keeps Intl formatting, and gains a title.
        const intl = page.locator('#intl time');
        assert.equal(await intl.textContent(), '13 Dec');
        assert.equal(await intl.getAttribute('title'), '13/12/26, 11:00 pm');

        // Every date word is in the published translation list.
        const published = (await import(`${repo}/plugin-kit-web/translations/plugin-kit.json`, { with: { type: 'json' } })).default;
        const labels = await page.evaluate(() => Object.values(window.hostDateLabels));
        for (const label of labels) assert.ok(published.messages.includes(label), `${label} must be published.`);

        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
    }
} finally {
    await server.close();
}
console.log('Host dates passed.');
