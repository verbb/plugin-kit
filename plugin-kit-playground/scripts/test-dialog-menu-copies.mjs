/** Escape and a press outside close a menu in a dialog, and not the dialog, when they come from two copies of Plugin Kit. */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'vite';

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(playground);
const built = process.env.TEST_BUILT === '1';
const COPY = '?second-copy';

/** Gives everything imported by a `?second-copy` module its own copy too, as another plugin's bundle would have. */
const secondCopy = {
    name: 'second-copy',
    enforce: 'pre',
    async resolveId(source, importer, options) {
        const wanted = source.endsWith(COPY);

        if (!wanted && !importer?.endsWith(COPY)) {
            return null;
        }

        const resolved = await this.resolve(source.replace(COPY, ''), importer?.replace(COPY, ''), { ...options, skipSelf: true });

        return resolved?.id.startsWith(`${repo}/plugin-kit-web/`) ? resolved.id.replace(/\?.*$/, '') + COPY : resolved;
    },
};

const server = await createServer({
    configFile: false,
    root: playground,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/dialog-menu-copies.html'] },
    plugins: [secondCopy],
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js/,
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
        const isOpen = (selector) => page.evaluate((name) => document.querySelector(name).open, selector);

        for (const query of ['?copies=1', '?copies=2&first=dialog', '?copies=2&first=menu', '?older=dialog', '?older=menu']) {
            const name = `${engine.name()}: ${query}`;
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/dialog-menu-copies.html${query}`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await page.locator('pk-dialog button[slot="trigger"]').click();
                await page.waitForFunction(() => document.querySelector('pk-dropdown-menu').open);

                await page.keyboard.press('Escape');
                assert.equal(await isOpen('pk-dropdown-menu'), false, 'the first Escape closes the menu');
                assert.equal(await isOpen('pk-dialog'), true, 'the first Escape keeps the dialog');

                // An older copy closes both on a press outside until its plugin is updated.
                if (!query.includes('older')) {
                    assert.equal(await page.evaluate(() => document.activeElement.slot), 'trigger', 'focus goes back to the menu’s button');

                    await page.locator('pk-dialog button[slot="trigger"]').click();
                    await page.waitForFunction(() => document.querySelector('pk-dropdown-menu').open);
                    await page.mouse.click(10, 10);
                    assert.equal(await isOpen('pk-dropdown-menu'), false, 'a press outside closes the menu');
                    assert.equal(await isOpen('pk-dialog'), true, 'a press outside keeps the dialog');

                    // Neither a menu that's removed as it opens nor one whose close was cancelled may block the dialog.
                    await page.evaluate(async () => {
                        const menu = document.querySelector('pk-dropdown-menu');
                        const removed = menu.cloneNode(true);
                        menu.after(removed);
                        removed.open = true;
                        removed.remove();

                        menu.open = true;
                        await menu.updateComplete;
                        menu.addEventListener('pk-hide', (event) => event.preventDefault(), { once: true });
                        menu.open = false;
                        await new Promise((resolve) => { menu.addEventListener('pk-after-show', resolve, { once: true }); });
                        menu.open = false;
                        await new Promise((resolve) => { menu.addEventListener('pk-after-hide', resolve, { once: true }); });
                    });
                }

                await page.keyboard.press('Escape');
                assert.equal(await isOpen('pk-dialog'), false, 'the next Escape closes the dialog');
                console.log(`PASS ${name}`);
            } catch (error) {
                failures += 1;
                console.error(`FAIL ${name}\n${error.message}`);
            }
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
