/** pk-connect must only show the browser's stack trace when the host sets show-stack. */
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
    optimizeDeps: { entries: ['tests/connect-error.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

try {
    await server.listen();
    for (const engine of [chromium, firefox, webkit]) {
        const browser = await engine.launch({ headless: true });
        try {
            const page = await browser.newPage();
            await page.goto(`${server.resolvedUrls.local[0]}tests/connect-error.html`);
            await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });

            const errorFor = async (id) => {
                await page.locator(`#${id} pk-button`).click();
                await page.locator('pk-dialog.pk-connect-dialog .pk-connect-dialog__message').filter({ hasText: 'Not connected' }).waitFor({ state: 'attached' });

                return page.evaluate((elementId) => {
                    const dialog = document.querySelector('pk-dialog.pk-connect-dialog');
                    const result = {
                        details: dialog.querySelector('[slot="details"]')?.textContent ?? null,
                        copyable: dialog.querySelector('pk-state-panel').copyable,
                    };
                    // Removing the element also removes its dialog, so the next one starts clean.
                    document.getElementById(elementId).remove();

                    return result;
                }, id);
            };

            assert.deepEqual(await errorFor('live'), { details: null, copyable: false }, 'The browser stack must be hidden by default');
            assert.deepEqual(await errorFor('dev'), { details: 'Error: Request failed\n    at browser-stack.js:1:2', copyable: true }, 'show-stack must show the browser stack');
            assert.deepEqual(await errorFor('server'), { details: '/app/Provider.php:10', copyable: true }, 'The server trace must not need show-stack');
            console.log(`PASS connect error details (${engine.name()}, ${built ? 'built package' : 'source'})`);
        } finally {
            await browser.close();
        }
    }
} finally {
    await server.close();
}
