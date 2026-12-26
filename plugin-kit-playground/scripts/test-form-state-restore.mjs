/** Going back to a page restores controls that have a name, and never gives one without a name another's value. */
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
    optimizeDeps: { entries: ['tests/form-state-restore.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

async function run(engine) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    try {
        const page = await browser.newPage();
        page.setDefaultTimeout(5000);
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        const base = `${server.resolvedUrls.local[0]}tests/`;
        const ready = () => page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });

        for (const query of ['', '?late']) {
            const name = `${engine.name()}: going back${query ? ' to a table that is added late' : ''}`;
            try {
                await page.goto(`${base}form-state-restore.html${query}`);
                await ready();
                await page.locator('#named input').fill('Typed');
                await page.locator('#first tbody input').first().fill('Changed');
                await page.goto('about:blank');
                await page.goBack();
                await ready();
                // Chromium restores controls a moment after they're added.
                await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)));

                assert.equal(await page.evaluate(() => window.rows('first')), 'A1|A2', 'first table');
                assert.equal(await page.evaluate(() => window.rows('second')), 'B1|B2|B3', 'second table');
                // Only Chromium saves the state of custom elements.
                if (engine === chromium) {
                    assert.equal(await page.evaluate(() => document.querySelector('#named').value), 'Typed', 'named input');
                }
                console.log(`ok - ${name}`);
            } catch (error) {
                failures += 1;
                console.error(`not ok - ${name}\n${error.message}`);
            }
        }
        assert.deepEqual(errors, [], 'no browser exceptions');
    } finally {
        await browser.close();
    }
    return failures;
}

try {
    await server.listen();
    const failures = (await Promise.all([chromium, firefox, webkit].map(run))).reduce((total, count) => total + count, 0);
    console.log(`${failures} failed (${built ? 'built package' : 'source'})`);
    process.exitCode = failures ? 1 : 0;
} finally {
    await server.close();
}
