/** Up and Down move through pk-autocomplete's options, and every other key edits the text. */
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
    optimizeDeps: { entries: ['tests/autocomplete-keyboard.html'] },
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

        const input = page.locator('#autocomplete input[role="combobox"]');
        const state = () => page.locator('#autocomplete').evaluate((element) => ({
            value: element.value,
            open: element.open,
            highlighted: element.querySelector('pk-option[highlighted]')?.value ?? null,
        }));
        const check = async (name, keys, expected) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/autocomplete-keyboard.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await page.locator('#autocomplete').evaluate((element) => {
                    element.addEventListener('pk-after-show', () => { document.body.dataset.shown = 'true'; }, { once: true });
                });
                await input.click();
                await page.locator('body[data-shown="true"]').waitFor({ state: 'attached' });
                await keys();

                // The list closes after its animation, so give it a moment before failing.
                for (let tries = 0; tries < 40 && JSON.stringify(await state()) !== JSON.stringify(expected); tries++) {
                    await page.waitForTimeout(25);
                }

                assert.deepEqual(await state(), expected);
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };
        const press = (...keys) => async () => {
            for (const key of keys) await page.keyboard.press(key);
        };

        await check('Down starts at the first option', press('ArrowDown'), { value: '', open: true, highlighted: 'new-jersey' });
        await check('Up starts at the last option', press('ArrowUp'), { value: '', open: true, highlighted: 'ohio' });
        await check('Down moves on without choosing', press('ArrowDown', 'ArrowDown'), { value: '', open: true, highlighted: 'new-york' });
        await check('Down goes back to the first option from the last', press('ArrowUp', 'ArrowDown'), { value: '', open: true, highlighted: 'new-jersey' });
        await check('Enter chooses the highlighted option', press('ArrowDown', 'ArrowDown', 'Enter'), { value: 'new-york', open: false, highlighted: 'new-york' });
        await check('Enter keeps the text when nothing is highlighted', async () => {
            await page.keyboard.type('new');
            await page.keyboard.press('Enter');
        }, { value: 'new', open: false, highlighted: null });
        await check('a space is typed', () => page.keyboard.type('new york'), { value: 'new york', open: true, highlighted: null });
        await check('Left and Right move in the text', async () => {
            await page.keyboard.type('ne');
            await page.keyboard.press('ArrowLeft');
            await page.keyboard.type('1');
            await page.keyboard.press('ArrowRight');
            await page.keyboard.type('2');
        }, { value: 'n1e2', open: true, highlighted: null });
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
