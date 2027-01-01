/** Dragging a Matrix block disconnects and reconnects the components in it, which must all keep working. */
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
    optimizeDeps: { entries: ['tests/element-moves.html'] },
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

        const check = async (name, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/element-moves.html`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await page.waitForFunction(() => document.querySelector('pk-editable-table').dndReady);
                await page.evaluate(() => window.move());
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('rows can still be dragged', async () => {
            const handles = page.locator('pk-editable-table .action-handle');
            await page.waitForFunction(() => document.querySelector('pk-editable-table').dndReady);
            const from = await handles.nth(0).boundingBox();
            const to = await handles.nth(2).boundingBox();
            await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
            await page.mouse.down();
            await page.mouse.move(from.x + from.width / 2, to.y + to.height / 2 + 8, { steps: 12 });
            await page.mouse.up();
            await page.waitForFunction(() => document.querySelector('pk-editable-table').rows.map((row) => row.label).join() === 'Two,Three,One');
        });

        for (const [name, editor] of [['pk-code-editor', '.cm-content'], ['pk-tiptap-input', '.ProseMirror']]) {
            await check(`${name} keeps its value and takes typing`, async () => {
                const content = page.locator(`${name} ${editor}`);
                assert.equal((await content.textContent()).trim(), 'one');
                await content.click();
                await page.keyboard.press('End');
                await page.keyboard.type(' two');
                assert.equal(await page.evaluate((tag) => document.querySelector(tag).value, name), 'one two');
            });
        }

        await check('pk-tiptap-content still shows its text', async () => {
            assert.equal((await page.locator('pk-tiptap-content .ProseMirror').textContent()).trim(), 'Shown text');
        });

        await check('pk-input-group still follows its control', async () => {
            await page.evaluate(() => document.querySelector('pk-input-group-input').setAttribute('invalid', ''));
            await page.locator('pk-input-group[data-invalid]').waitFor();
        });

        await check('pk-tooltip still follows its popup to another side', async () => {
            await page.getByRole('button', { name: 'Hover' }).hover();
            await page.waitForFunction(() => document.querySelector('pk-tooltip').contentSide);
            assert.equal(await page.evaluate(() => {
                const tooltip = document.querySelector('pk-tooltip');
                tooltip.popupElement.setAttribute('data-current-placement', 'left');
                tooltip.popupElement.dispatchEvent(new Event('pk-reposition'));
                return tooltip.contentSide;
            }), 'left');
        });

        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
    }
    return failures;
}

try {
    await server.listen();
    const engines = process.env.TEST_BROWSER ? [{ chromium, firefox, webkit }[process.env.TEST_BROWSER]] : [chromium, firefox, webkit];
    const failures = (await Promise.all(engines.map(run))).reduce((total, count) => total + count, 0);
    process.exitCode = failures ? 1 : 0;
} finally {
    await server.close();
}
