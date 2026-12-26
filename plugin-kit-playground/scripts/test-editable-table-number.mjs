/** A number cell takes any number, so the browser mustn't report a decimal as invalid. */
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
    optimizeDeps: { entries: ['tests/editable-table-number.html'] },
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
        await page.goto(`${server.resolvedUrls.local[0]}tests/editable-table-number.html`);
        await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });

        const name = `${engine.name()}: decimals in number cells`;
        try {
            const cells = page.locator('pk-editable-table tbody input');
            const invalid = () => cells.evaluateAll((inputs) => inputs.filter((input) => !input.validity.valid).map((input) => input.value));
            assert.equal(await cells.count(), 6);
            assert.deepEqual(await invalid(), [], 'on opening');

            await cells.last().fill('12.25');
            assert.deepEqual(await invalid(), [], 'after typing');
            assert.equal(await page.evaluate(() => document.querySelector('pk-editable-table').rows.at(-1).price), '12.25');
            console.log(`ok - ${name}`);
        } catch (error) {
            failures += 1;
            console.error(`not ok - ${name}\n${error.message}`);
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
