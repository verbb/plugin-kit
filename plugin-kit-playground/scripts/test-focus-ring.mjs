/** Keyboard focus must change how a control looks, with normal colors and with forced colors. */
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
    optimizeDeps: { entries: ['tests/focus-ring.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

// WebKit has no forced colors mode, so only the normal colors are checked there.
const modes = [[chromium, 'none'], [chromium, 'active'], [firefox, 'none'], [firefox, 'active'], [webkit, 'none']];
const controls = {
    date: 'pk-date-picker .control',
    time: 'pk-time-picker button.control',
    dropdown: 'pk-select button.control',
    checkbox: 'pk-checkbox .input',
    lightswitch: 'pk-lightswitch .switch',
    'color swatch': 'pk-color-input .swatch-picker',
    'delete button': 'pk-button[aria-label^="Delete"] .button',
};

async function run(engine, forcedColors) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    try {
        const page = await browser.newPage({ viewport: { width: 1200, height: 400 }, forcedColors });
        page.setDefaultTimeout(5000);
        await page.goto(`${server.resolvedUrls.local[0]}tests/focus-ring.html`);
        await page.locator('body[data-ready="true"]').waitFor();
        // Counts the pixels that clearly changed. Chromium can redraw a few of them very slightly differently.
        const changed = (first, second) => page.evaluate(async (images) => {
            const [a, b] = await Promise.all(images.map(async (image) => {
                const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${image}`)).blob());
                const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
                context.drawImage(bitmap, 0, 0);
                return context.getImageData(0, 0, bitmap.width, bitmap.height).data;
            }));
            let count = 0;
            for (let index = 0; index < a.length; index += 4) {
                if ([0, 1, 2].some((channel) => Math.abs(a[index + channel] - b[index + channel]) > 20)) count += 1;
            }
            return count;
        }, [first.toString('base64'), second.toString('base64')]);
        // Without an earlier key press, focusing from a script might not count as keyboard focus.
        await page.keyboard.press('Shift');
        for (const [name, selector] of Object.entries(controls)) {
            const label = `${engine.name()} forced-colors=${forcedColors}: ${name}`;
            try {
                const control = page.locator(`#table ${selector}`).first();
                const shot = async () => {
                    await page.waitForTimeout(250);
                    return page.screenshot();
                };
                await control.waitFor({ state: 'attached' });
                const before = await shot();
                await control.evaluate((element) => element.focus());
                const focused = await shot();
                await control.evaluate((element) => element.blur());
                assert.equal(await changed(before, await shot()), 0, 'the page looks the same again without focus');
                assert.ok(await changed(before, focused) > 100, 'focus is visible');
                console.log(`PASS ${label}`);
            } catch (error) {
                failures += 1;
                console.error(`FAIL ${label}\n  ${error.message}`);
            }
        }
        // The outline is drawn inside the field, where it would cover the first letter and the text cursor.
        if (forcedColors === 'active') {
            const label = `${engine.name()} forced-colors=${forcedColors}: text field`;
            try {
                const gap = await page.locator('#table pk-input .input').first().evaluate((element) => {
                    element.focus();
                    const { outlineOffset, outlineStyle, paddingLeft } = getComputedStyle(element);
                    return outlineStyle === 'solid' ? parseFloat(paddingLeft) + parseFloat(outlineOffset) : NaN;
                });
                assert.ok(gap >= 0, `the outline is clear of the text, by ${gap}px`);
                console.log(`PASS ${label}`);
            } catch (error) {
                failures += 1;
                console.error(`FAIL ${label}\n  ${error.message}`);
            }
        }
    } finally {
        await browser.close();
    }
    return failures;
}

let failures = 0;
try {
    await server.listen();
    for (const [engine, forcedColors] of modes) failures += await run(engine, forcedColors);
} finally {
    await server.close();
}
process.exitCode = failures ? 1 : 0;
