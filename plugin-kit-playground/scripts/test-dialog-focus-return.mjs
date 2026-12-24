/** Closing pk-dialog must return focus to the control that opened it, or to the menu's trigger when a menu item did. */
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
    optimizeDeps: { entries: ['tests/dialog-focus-return.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

const menus = [
    { menu: 'page-menu', trigger: 'page-trigger', item: 'page-item' },
    { menu: 'external-menu', trigger: 'external-trigger', item: 'external-item' },
    { menu: 'row-menu', trigger: 'row-trigger', item: 'row-item' },
];

async function run(engine) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    try {
        const page = await browser.newPage();
        page.setDefaultTimeout(5000);
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/dialog-focus-return.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };
        const opened = () => page.waitForFunction(() => document.querySelector('#dialog').matches('[open]') && !document.querySelector('#dialog').shadowRoot.querySelector('dialog').classList.contains('show'));
        const close = async () => {
            await opened();
            await page.evaluate(() => {
                window.dialogHidden = new Promise((resolve) => document.querySelector('#dialog').addEventListener('pk-after-hide', resolve, { once: true }));
            });
            await page.keyboard.press('Escape');
            // Focus is restored in a timer queued as the dialog closes.
            await page.evaluate(async () => { await window.dialogHidden; await new Promise((resolve) => setTimeout(resolve, 50)); });
        };
        const focused = () => page.evaluate(() => window.focusedId());
        const openMenu = async ({ menu, trigger }) => {
            await page.locator(`#${trigger}`).press('ArrowDown');
            await page.waitForFunction(() => window.focusedId()?.endsWith('-item'));
            assert.equal(await page.locator(`#${menu}`).evaluate((el) => el.open), true);
        };

        await check('a button', async () => {
            await page.locator('#plain').press('Enter');
            await close();
            assert.equal(await focused(), 'plain');
        });
        await check('a button inside a component that delegates focus', async () => {
            await page.locator('#row-button').press('Enter');
            await close();
            assert.equal(await focused(), 'row-button');
        });
        for (const target of menus) {
            for (const openOn of ['click', 'select']) {
                await check(`${target.item} by pointer, opened on ${openOn}`, async () => {
                    await page.evaluate((value) => { window.openOn = value; }, openOn);
                    await page.locator(`#${target.trigger}`).click();
                    await page.locator(`#${target.item}`).click();
                    await close();
                    assert.equal(await focused(), target.trigger);
                });
            }
            await check(`${target.item} by keyboard`, async () => {
                await page.evaluate(() => { window.openOn = 'select'; });
                await openMenu(target);
                await page.keyboard.press('Enter');
                await close();
                assert.equal(await focused(), target.trigger);
            });
        }
        await check('a submenu item', async () => {
            await page.evaluate(() => { window.openOn = 'select'; });
            await page.locator('#page-trigger').click();
            await page.locator('#parent-item').hover();
            await page.locator('#sub-item').click();
            await close();
            assert.equal(await focused(), 'page-trigger');
        });
        for (const change of ['removed', 'disabled']) {
            await check(`an opener ${change} while the dialog was open falls back to its component`, async () => {
                await page.locator('#row-button').press('Enter');
                await opened();
                await page.locator('#row-button').evaluate((el, value) => {
                    if (value === 'removed') {
                        el.remove();
                    } else {
                        el.disabled = true;
                    }
                }, change);
                await close();
                assert.equal(await focused(), 'Search votes');
            });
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
