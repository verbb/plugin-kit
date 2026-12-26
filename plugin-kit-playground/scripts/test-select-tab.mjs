/** Tab must close an open pk-select, keep its value and leave focus on the control it moved to. */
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
    optimizeDeps: { entries: ['tests/select-tab.html'] },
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

        const select = page.locator('#select');
        const open = async () => {
            await select.evaluate((element) => {
                element.addEventListener('pk-after-show', () => { document.body.dataset.shown = 'true'; }, { once: true });
                element.addEventListener('pk-after-hide', () => { document.body.dataset.hidden = 'true'; }, { once: true });
                element.shadowRoot.querySelector('button').focus();
            });
            await page.keyboard.press('Enter');
            await page.locator('body[data-shown="true"]').waitFor({ state: 'attached' });
        };
        // Focus is only final once the menu has finished closing.
        const closed = () => page.locator('body[data-hidden="true"]').waitFor({ state: 'attached' });
        const state = () => page.evaluate(() => ({ open: document.querySelector('#select').open, value: document.querySelector('#select').value, focus: document.activeElement.id }));

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/select-tab.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('Tab closes the menu and moves on', async () => {
            await open();
            await page.keyboard.press('Tab');
            await closed();
            assert.deepEqual(await state(), { open: false, value: 'green', focus: 'after' });
        });
        await check('Tab does not choose the highlighted option', async () => {
            await open();
            await page.keyboard.press('ArrowDown');
            await page.keyboard.press('Tab');
            await closed();
            assert.deepEqual(await state(), { open: false, value: 'green', focus: 'after' });
        });
        await check('Shift+Tab closes the menu and keeps focus', async () => {
            await open();
            await page.keyboard.press('Shift+Tab');
            await closed();
            const { open: isOpen, value, focus } = await state();
            assert.deepEqual({ isOpen, value }, { isOpen: false, value: 'green' });
            // Safari's Tab skips buttons by default, so it passes the select's own button.
            assert.equal(focus, engine === webkit ? 'before' : 'select');
        });
        await check('Tab straight after opening keeps focus', async () => {
            await select.evaluate((element) => element.shadowRoot.querySelector('button').focus());
            await page.keyboard.press('Enter');
            await page.keyboard.press('Tab');
            await page.waitForTimeout(600);
            const { open: isOpen, value, focus } = await state();
            assert.deepEqual({ isOpen, value }, { isOpen: false, value: 'green' });
            assert.ok(focus, 'something has focus');
        });
        await check('Escape still returns focus to the select', async () => {
            await open();
            await page.keyboard.press('Escape');
            await closed();
            assert.deepEqual(await state(), { open: false, value: 'green', focus: 'select' });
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
