/** After a pk-editable-table row is dragged, the rows on screen must keep matching the rows in the data. */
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
    optimizeDeps: { entries: ['tests/editable-table-drag.html'] },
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

        const table = page.locator('#table');
        const settle = () => page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 50)));
        const handle = (name) => table.locator('tr').filter({ has: page.getByRole('button', { name: `Delete ${name}`, exact: true }) }).locator('.action-handle');
        const drag = async (name, target, { cancel = false } = {}) => {
            // Tables turn dragging on a moment after they load.
            await page.waitForFunction(() => document.querySelector('#table').dndReady);
            const from = await handle(name).boundingBox();
            const to = await handle(target).boundingBox();
            const x = from.x + from.width / 2;
            const end = to.y + to.height / 2 + (to.y > from.y ? 8 : -8);
            await page.mouse.move(x, from.y + from.height / 2);
            await page.mouse.down();
            await page.mouse.move(x, end, { steps: 12 });
            if (cancel) {
                await page.evaluate(() => document.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: 1 })));
            }
            await page.mouse.up();
            await settle();
        };
        const expectOrder = async (expected) => {
            assert.equal(await page.evaluate(() => window.saved()), expected, 'saved order');
            assert.equal(await page.evaluate(() => window.shown()), expected, 'order on screen');
        };

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/editable-table-drag.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('drag a row down, then delete another', async () => {
            await drag('Alpha', 'Gamma');
            await expectOrder('Beta|Gamma|Alpha|Delta|Epsilon');
            await table.getByRole('button', { name: 'Delete Gamma', exact: true }).click();
            await settle();
            await expectOrder('Beta|Alpha|Delta|Epsilon');
        });
        await check('drag a row up, then delete it', async () => {
            await drag('Delta', 'Beta');
            await expectOrder('Alpha|Delta|Beta|Gamma|Epsilon');
            await table.getByRole('button', { name: 'Delete Delta', exact: true }).click();
            await settle();
            await expectOrder('Alpha|Beta|Gamma|Epsilon');
        });
        await check('drag two rows, then add one', async () => {
            await drag('Alpha', 'Gamma');
            await drag('Epsilon', 'Beta');
            await expectOrder('Epsilon|Beta|Gamma|Alpha|Delta');
            await table.getByRole('button', { name: 'Add choice', exact: true }).click();
            await settle();
            await expectOrder('Epsilon|Beta|Gamma|Alpha|Delta|(new)');
        });
        await check('a cancelled drag changes nothing', async () => {
            await drag('Alpha', 'Gamma', { cancel: true });
            await expectOrder('Alpha|Beta|Gamma|Delta|Epsilon');
            await table.getByRole('button', { name: 'Delete Beta', exact: true }).click();
            await settle();
            await expectOrder('Alpha|Gamma|Delta|Epsilon');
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
