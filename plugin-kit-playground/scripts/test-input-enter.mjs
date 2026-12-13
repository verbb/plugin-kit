/** Enter in pk-input must only be claimed by a form that handles pk-implicit-submit. */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'vite';

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(playground);
const built = process.env.TEST_BUILT === '1';
const server = await createServer({
    configFile: false,
    root: playground,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/input-enter.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

try {
    await server.listen();
    for (const engine of [chromium, firefox, webkit]) {
        const browser = await engine.launch({ headless: true });
        try {
            const page = await browser.newPage();
            const url = `${server.resolvedUrls.local[0]}tests/input-enter.html`;
            await page.goto(url);
            await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });

            for (const id of ['page', 'slideout', 'schema-field']) {
                await page.locator(`#${id} input`).press('Enter');
            }

            const { seen, implicitSubmits } = await page.evaluate(() => ({ seen: window.seen, implicitSubmits: window.implicitSubmits }));
            assert.deepEqual(seen, ['page', 'slideout'], 'Enter must reach other listeners unless a form handled it');
            assert.equal(implicitSubmits, 1, 'Enter must still submit a form that handles it');
            assert.equal(page.url(), url, 'Enter must not submit or navigate the page’s own forms');
            console.log(`PASS input Enter (${engine.name()}, ${built ? 'built package' : 'source'})`);
        } finally {
            await browser.close();
        }
    }
} finally {
    await server.close();
}
