/** An open pk-tooltip must not take clicks meant for the controls it covers. */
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
    optimizeDeps: { entries: ['tests/tooltip-pointer.html'] },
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

        // Every point between the two buttons and across the covered one, while the tooltip is open.
        const covered = () => page.evaluate(() => {
            const above = document.querySelector('#above').getBoundingClientRect();
            const below = document.querySelector('#below').getBoundingClientRect();
            const x = below.left + below.width / 2;
            const hits = [];
            for (let y = above.top + 1; y < below.top; y++) {
                const hit = document.elementFromPoint(x, y);
                hits.push(hit?.localName === 'pk-tooltip' ? 'pk-tooltip' : hit?.id || 'page');
            }
            return [...new Set(hits)];
        });

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/tooltip-pointer.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('the control under a tooltip can be clicked', async () => {
            await page.locator('#below').hover();
            await page.locator('body[data-shown="true"]').waitFor({ state: 'attached' });
            const box = await page.locator('#tip').evaluate((element) => element.shadowRoot.querySelector('.content').getBoundingClientRect().toJSON());
            const above = await page.locator('#above').boundingBox();
            assert.ok(box.top < above.y + above.height && box.bottom > above.y, 'the tooltip should cover the button above');
            assert.ok(!(await covered()).includes('pk-tooltip'), `under the pointer: ${await covered()}`);
            // A press and release with no time for the tooltip to close.
            await page.mouse.move(above.x + above.width / 2, above.y + above.height / 2);
            await page.mouse.down();
            await page.mouse.up();
            assert.equal(await page.evaluate(() => window.clicks), 1);
        });
        await check('a button wrapped by its tooltip can be clicked', async () => {
            await page.locator('#wrapped').click();
            assert.equal(await page.evaluate(() => window.wrappedClicks), 1);
        });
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
