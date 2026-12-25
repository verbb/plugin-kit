/** pk-image-browser must close when focus leaves it, keep its search box in view, and not report a search as a change of value. */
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
    optimizeDeps: { entries: ['tests/image-browser.html'] },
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
        const page = await browser.newPage({ viewport: { width: 1000, height: 640 } });
        page.setDefaultTimeout(5000);
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));

        const browserEl = page.locator('#browser');
        const event = (name) => page.locator(`body[data-${name}="true"]`).waitFor({ state: 'attached' });
        const open = async () => {
            await browserEl.evaluate((element) => {
                delete document.body.dataset.shown;
                delete document.body.dataset.hidden;
                // The gallery's tooltip sends the same events, before the gallery itself has finished closing.
                const mark = (event) => {
                    if (event.composedPath()[0] === element) {
                        document.body.dataset[event.type === 'pk-after-show' ? 'shown' : 'hidden'] = 'true';
                    }
                };
                element.addEventListener('pk-after-show', mark);
                element.addEventListener('pk-after-hide', mark);
                element.shadowRoot.querySelector('[part="trigger"]').focus();
            });
            await page.keyboard.press('Enter');
            await event('shown');
            await page.waitForFunction(() => document.querySelector('#browser').shadowRoot.activeElement?.matches('[part="panel-input"]'));
        };
        const state = () => page.evaluate(() => ({ open: document.querySelector('#browser').open, value: document.querySelector('#browser').value, focus: document.activeElement.id }));

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/image-browser.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('Tab closes the gallery straight after it opens', async () => {
            await open();
            // Chrome also stops at the scrolling list of icons.
            for (let i = 0; i < 3 && (await state()).focus === 'browser'; i++) {
                await page.keyboard.press('Tab');
            }
            await event('hidden');
            assert.deepEqual(await state(), { open: false, value: 'star-1', focus: 'after' });
        });
        await check('Shift+Tab closes the gallery', async () => {
            await open();
            // Leaving backwards passes the gallery's own buttons, except in Safari, where Tab skips them.
            for (let i = 0; i < 4 && (await state()).focus === 'browser'; i++) {
                await page.keyboard.press('Shift+Tab');
            }
            await event('hidden');
            assert.deepEqual(await state(), { open: false, value: 'star-1', focus: 'before' });
        });
        await check('Escape still returns focus to the gallery button', async () => {
            await open();
            await page.keyboard.press('Escape');
            await event('hidden');
            assert.deepEqual(await state(), { open: false, value: 'star-1', focus: 'browser' });
        });
        await check('its own button still closes the gallery', async () => {
            await open();
            await browserEl.locator('[part="trigger"]').click();
            await event('hidden');
            assert.equal((await state()).open, false);
        });
        await check('searching is not reported as a change, but choosing is', async () => {
            await open();
            await page.keyboard.type('star 12');
            assert.deepEqual(await page.evaluate(() => window.inputs), [], 'input events while searching');
            await page.keyboard.press('ArrowDown');
            await page.keyboard.press('Enter');
            await event('hidden');
            assert.deepEqual(await page.evaluate(() => window.inputs), ['star-12'], 'input events after choosing');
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
