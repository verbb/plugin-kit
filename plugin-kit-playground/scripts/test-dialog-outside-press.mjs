/** A press outside pk-dialog closes the topmost overlay only, so an open list closes before its dialog does. */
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
    optimizeDeps: { entries: ['tests/dialog-outside-press.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

const OUTSIDE = { x: 20, y: 700 };
const overlays = {
    select: '#select [part~="control"]',
    menu: '#menu-trigger',
    combobox: '#combobox [part~="input"]',
    date: '#date [part~="base"]',
    popover: '#popover-trigger',
};

async function run(engine) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    try {
        for (const touch of [false, true]) {
            const context = await browser.newContext({ hasTouch: touch });
            const page = await context.newPage();
            page.setDefaultTimeout(5000);
            const errors = [];
            page.on('pageerror', (error) => errors.push(error.message));

            const press = async ({ x, y } = OUTSIDE) => {
                await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
                await page.waitForTimeout(400);
            };
            const isOpen = (id) => page.evaluate((value) => document.getElementById(value).open, id);
            const show = async (id) => {
                await page.locator(`#${id}`).evaluate((el) => el.show());
                await page.waitForTimeout(300);
            };
            const check = async (name, test) => {
                const label = `${engine.name()}${touch ? ' touch' : ''}: ${name}`;
                try {
                    await page.goto(`${server.resolvedUrls.local[0]}tests/dialog-outside-press.html`);
                    await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                    await show('dialog');
                    await test();
                    console.log(`PASS ${label}`);
                } catch (error) {
                    failures++;
                    console.error(`FAIL ${label}: ${error.message.replace(/\s+/g, ' ')}`);
                }
            };

            await check('nothing open', async () => {
                await press();
                assert.equal(await isOpen('dialog'), false);
            });
            for (const [id, trigger] of Object.entries(overlays)) {
                await check(`${id} closes first, then the dialog`, async () => {
                    await page.locator(trigger).first().click();
                    await page.waitForTimeout(400);
                    assert.equal(await isOpen(id), true, 'opens');
                    await press();
                    assert.equal(await isOpen(id), false, 'overlay closed');
                    assert.equal(await isOpen('dialog'), true, 'dialog still open');
                    await press();
                    assert.equal(await isOpen('dialog'), false, 'dialog closed by the next press');
                });
            }
            await check('nested dialog closes on its own', async () => {
                await show('nested');
                await page.locator('#nested-select [part~="control"]').click();
                await page.waitForTimeout(400);
                await press();
                assert.deepEqual([await isOpen('nested-select'), await isOpen('nested'), await isOpen('dialog')], [false, true, true]);
                await press();
                assert.deepEqual([await isOpen('nested'), await isOpen('dialog')], [false, true]);
                await press();
                assert.equal(await isOpen('dialog'), false);
            });
            for (const [id, trigger] of Object.entries(overlays)) {
                await check(`Escape closes ${id} first, then the dialog`, async () => {
                    await page.locator(trigger).first().click();
                    await page.waitForTimeout(400);
                    await page.keyboard.press('Escape');
                    await page.waitForTimeout(400);
                    assert.deepEqual([await isOpen(id), await isOpen('dialog')], [false, true]);
                    if (id === 'date') {
                        assert.equal(await page.evaluate(() => document.activeElement?.id), 'date', 'focus returns to the date');
                    }
                    await page.keyboard.press('Escape');
                    await page.waitForTimeout(400);
                    assert.equal(await isOpen('dialog'), false);
                });
            }
            if (!touch) {
                await check('a press that starts in the dialog and ends outside keeps it open', async () => {
                    const box = await page.locator('#field').boundingBox();
                    await page.mouse.move(box.x + 5, box.y + 5);
                    await page.mouse.down();
                    await page.mouse.move(OUTSIDE.x, OUTSIDE.y, { steps: 5 });
                    await page.mouse.up();
                    await page.waitForTimeout(400);
                    assert.equal(await isOpen('dialog'), true);
                });
                await check('disable-pointer-dismissal keeps the dialog open', async () => {
                    await page.locator('#dialog').evaluate((el) => { el.disablePointerDismissal = true; });
                    await page.locator(overlays.select).click();
                    await page.waitForTimeout(400);
                    await press();
                    await press();
                    assert.deepEqual([await isOpen('select'), await isOpen('dialog')], [false, true]);
                });
            }
            assert.deepEqual(errors, [], 'no browser exceptions');
            await context.close();
        }
    } finally {
        await browser.close();
    }
    return failures;
}

try {
    await server.listen();
    let failures = 0;
    for (const engine of [chromium, firefox, webkit]) {
        failures += await run(engine);
    }
    console.log(`${failures} failed (${built ? 'built package' : 'source'})`);
    process.exitCode = failures ? 1 : 0;
} finally {
    await server.close();
}
