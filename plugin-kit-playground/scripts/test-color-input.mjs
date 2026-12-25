/** pk-color-input must keep every digit of a pasted colour, and still stop typing at six. */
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
    optimizeDeps: { entries: ['tests/color-input.html'] },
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

        const input = page.getByRole('textbox', { name: 'Colour', exact: true });
        const caretTo = (start, end = start) => input.evaluate((element, range) => { element.focus(); element.setSelectionRange(...range); }, [start, end]);
        // Browsers apply `maxlength` to inserted text, so this is cut like a paste. Typed keys arrive one at a time.
        const paste = (text) => page.evaluate((value) => document.execCommand('insertText', false, value), text);
        const expectColor = async (digits) => {
            assert.equal(await input.inputValue(), digits, 'digits shown');
            assert.equal(await page.locator('#color').evaluate((element) => element.value), digits ? `#${digits}` : '', 'value');
        };

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/color-input.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('paste a colour with its #', async () => {
            await caretTo(0);
            await paste('#2563eb');
            await expectColor('2563eb');
        });
        await check('paste a colour without its #', async () => {
            await caretTo(0);
            await paste('2563EB');
            await expectColor('2563eb');
        });
        await check('paste over a colour', async () => {
            await page.evaluate(() => window.setColor('#abcdef'));
            await caretTo(0, 6);
            await paste('#2563eb');
            await expectColor('2563eb');
        });
        await check('paste the same colour again', async () => {
            await page.evaluate(() => window.setColor('#2563eb'));
            await caretTo(0, 6);
            await paste('#2563eb');
            await expectColor('2563eb');
        });
        await check('typing stops at six digits', async () => {
            await caretTo(0);
            await page.keyboard.type('2563eb99');
            await expectColor('2563eb');
        });
        await check('typing into the middle of a full colour changes nothing', async () => {
            await page.evaluate(() => window.setColor('#2563eb'));
            await caretTo(2);
            await page.keyboard.type('f');
            await expectColor('2563eb');
        });
        await check('typing keeps the caret after a character that is not a digit', async () => {
            await page.evaluate(() => window.setColor('#abcd'));
            await caretTo(2);
            await page.keyboard.type('z1');
            await expectColor('ab1cd');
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
