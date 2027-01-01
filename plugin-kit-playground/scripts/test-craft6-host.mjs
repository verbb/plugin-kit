/** Plugin Kit gets what it needs from Craft 6's modules, and its dialogs sit on top of Craft's keyboard layers. */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'vite';

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(playground);
const server = await createServer({
    configFile: false,
    root: playground,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/craft6-host.html'] },
    resolve: {
        alias: [
            { find: '@craftcms/cp', replacement: `${playground}/tests/fixtures/craftcms-cp.js` },
            { find: '@craftcms/garnish', replacement: `${playground}/tests/fixtures/craftcms-garnish.js` },
            { find: /^@verbb\/plugin-kit-web\/src\//, replacement: `${repo}/plugin-kit-web/src/` },
            { find: '@verbb/plugin-kit-web/craft6', replacement: `${repo}/plugin-kit-web/src/craft6/index.ts` },
            { find: /^@verbb\/plugin-kit-web$/, replacement: `${repo}/plugin-kit-web/src/index.ts` },
        ],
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

        const check = async (name, query, test) => {
            try {
                await page.goto(`${server.resolvedUrls.local[0]}tests/craft6-host.html${query}`);
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        await check('translations, dates, handles and requests', '', async () => {
            assert.deepEqual(await page.evaluate(async () => {
                const at = '2026-12-13T20:00:00Z';
                return {
                    before: window.before,
                    translated: window.translatePluginKit('Clear search'),
                    other: window.otherTranslate('Clear search'),
                    date: window.hostFormatDate(new Date(2027, 0, 31)),
                    full: window.formatHostDateTime(at, 'full').text,
                    formats: ['d.m.yy', 'mm/dd/y', 'yy-mm-dd', 'd \'de\' m', 'd M yy'].map((format) => window.formatPickerDate(new Date(2027, 0, 5), format)),
                    handle: window.generateHandle('Été & Hiver'),
                    response: await window.hostRequest('POST', 'plugin/save', { data: { id: 1 } }),
                    calls: window.craftCalls,
                };
            }), {
                before: 'Clear search',
                translated: 'plugin-kit:Clear search',
                other: 'plugin-kit:Clear search',
                date: '31/1/2027',
                full: '14/12/2026, 07:00 GMT+11',
                formats: ['5.1.2027', '01/05/27', '2027-01-05', '5 de 1', null],
                handle: 'eteHiver',
                response: { data: { success: true } },
                calls: [{ method: 'POST', url: 'plugin/save', data: { id: 1 } }],
            });
        });

        for (const query of ['', '?adapter']) {
            const label = query ? 'with the Yii adapter' : 'without the Yii adapter';

            await check(`a dialog is Craft's top layer until it closes, ${label}`, query, async () => {
                await page.evaluate(() => window.pushSlideouts());
                await page.locator('#opener').click();
                await page.waitForFunction(() => window.topLayers().every((name) => name === 'pk-dialog'));
                await page.keyboard.press('Escape');
                await page.waitForFunction(() => !document.querySelector('pk-dialog').open);
                assert.deepEqual(await page.evaluate(() => [window.topLayers(), window.layerCounts()]), [['section', 'section'], [1, 1]]);
                // It can be opened again, and taken away while open
                await page.evaluate(() => { document.querySelector('pk-dialog').open = true; });
                await page.waitForFunction(() => window.topLayers().every((name) => name === 'pk-dialog'));
                await page.evaluate(() => window.closeDialog());
                assert.deepEqual(await page.evaluate(() => window.layerCounts()), [1, 1]);
                assert.equal(await page.evaluate(() => document.querySelectorAll('pk-dialog').length), 0);
            });
        }

        await check('a slideout that closes under a dialog doesn\'t leave its layer behind', '', async () => {
            await page.evaluate(() => window.pushSlideouts());
            await page.locator('#opener').click();
            await page.waitForFunction(() => window.topLayers()[0] === 'pk-dialog');
            await page.evaluate(() => { window.Garnish.uiLayerManager.removeLayer(); window.closeDialog(); });
            assert.deepEqual(await page.evaluate(() => window.layerCounts()), [0, 0]);
        });

        await check('focus returns to the control that opened a removed dialog', '', async () => {
            await page.locator('#opener').focus();
            await page.keyboard.press('Enter');
            await page.waitForFunction(() => document.activeElement?.localName === 'pk-dialog');
            await page.evaluate(() => window.closeDialog());
            assert.equal(await page.evaluate(() => document.activeElement.id), 'opener');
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
