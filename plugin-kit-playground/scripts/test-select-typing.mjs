/** Typing a label into an open pk-select must find it, including past a space. */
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
    optimizeDeps: { entries: ['tests/select-typing.html'] },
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

        const open = async () => {
            await page.locator('#select').evaluate((element) => {
                element.addEventListener('pk-after-show', () => { document.body.dataset.shown = 'true'; }, { once: true });
                element.shadowRoot.querySelector('button').focus();
            });
            await page.keyboard.press('ArrowDown');
            await page.locator('body[data-shown="true"]').waitFor({ state: 'attached' });
        };
        // Dispatched together, so a slow machine can't outlast the typing timeout.
        const type = (text) => page.evaluate((keys) => {
            for (const key of keys) {
                document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, composed: true }));
            }
        }, [...text]);
        const value = () => page.locator('#select').evaluate((element) => element.value);
        const expectSelected = async (expected) => {
            await page.waitForFunction(() => !document.querySelector('#select').open);
            assert.equal(await value(), expected);
        };

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/select-typing.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('a space continues a label being typed', async () => {
            await open();
            await type('dark green');
            assert.equal(await value(), '', 'nothing is selected while typing');
            await page.keyboard.press('Enter');
            await expectSelected('dark-green');
        });
        await check('a space selects when no label continues with one', async () => {
            await open();
            await type('light ');
            await expectSelected('light');
        });
        await check('a space selects the highlighted option without typing', async () => {
            await open();
            await page.keyboard.press('ArrowDown');
            await page.keyboard.press('Space');
            await expectSelected('dark-green');
        });
        await check('a space selects the option moved to while typing', async () => {
            await open();
            await type('dark');
            await page.evaluate(() => {
                for (const key of ['ArrowDown', ' ']) document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, composed: true }));
            });
            await expectSelected('dark-green');
        });
        await check('labels match however their spaces are written', async () => {
            await page.locator('pk-option').evaluateAll((options) => { options[1].innerHTML = 'Dark&nbsp;\n    green'; });
            await open();
            await type('dark green');
            await page.keyboard.press('Enter');
            await expectSelected('dark-green');
        });
        await check('a space selects once typing has stopped', async () => {
            await open();
            await type('dark');
            await page.waitForTimeout(900);
            await page.keyboard.press('Space');
            await expectSelected('dark-blue');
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
