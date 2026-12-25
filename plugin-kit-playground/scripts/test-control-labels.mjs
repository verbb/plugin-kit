/** An aria-label on pk-input, pk-textarea, pk-lightswitch or pk-select must name the control inside, not only the host. */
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
    optimizeDeps: { entries: ['tests/control-labels.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

const controls = [
    { id: 'input', role: 'textbox', name: 'Choice, Alpha' },
    { id: 'textarea', role: 'textbox', name: 'Description, Alpha' },
    { id: 'lightswitch', role: 'switch', name: 'Visible, Alpha' },
];
const labelled = [
    { id: 'labelled-input', role: 'textbox', name: 'Email' },
    { id: 'labelled-textarea', role: 'textbox', name: 'Notes' },
    { id: 'labelled-lightswitch', role: 'switch', name: 'Enabled' },
];
const cells = [
    { role: 'textbox', name: 'Choice, Beta' },
    { role: 'spinbutton', name: 'Votes, Beta' },
    { role: 'textbox', name: 'Description, Beta' },
    { role: 'switch', name: 'Visible, Beta' },
];

async function run(engine) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    try {
        const page = await browser.newPage();
        page.setDefaultTimeout(5000);
        await page.goto(`${server.resolvedUrls.local[0]}tests/control-labels.html`);
        await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });

        const check = async (name, test) => {
            try {
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };
        const named = (scope, { role, name }) => scope.getByRole(role, { name, exact: true }).count();

        for (const control of [...controls, ...labelled]) {
            await check(`${control.id} is named "${control.name}"`, async () => {
                assert.equal(await named(page.locator(`#${control.id}`), control), 1);
            });
        }
        for (const cell of cells) {
            await check(`table cell is named "${cell.name}"`, async () => {
                assert.equal(await named(page.locator('#table'), cell), 1);
            });
        }
        await check('the lightswitch exposes only its switch', async () => {
            assert.equal(await page.locator('#lightswitch').getByRole('checkbox').count(), 0);
        });
        await check('a select gives its name and its choice', async () => {
            const select = page.locator('#select');
            await select.getByRole('combobox', { name: 'Colour, Alpha', exact: true }).waitFor();
            assert.match(await select.ariaSnapshot(), /combobox "Colour, Alpha".*Green/);
            await select.evaluate(async (el) => { el.value = 'red'; await el.updateComplete; });
            assert.match(await select.ariaSnapshot(), /combobox "Colour, Alpha".*Red/);
        });
        await check('a select without an aria-label is still named by its text', async () => {
            assert.equal(await page.locator('#unlabelled-select').getByRole('button', { name: 'Green', exact: true }).count(), 1);
        });
        for (const { id, role } of controls) {
            await check(`${id} follows a changed and a removed aria-label`, async () => {
                const host = page.locator(`#${id}`);
                await host.evaluate(async (el) => { el.setAttribute('aria-label', 'Renamed'); await el.updateComplete; });
                assert.equal(await named(host, { role, name: 'Renamed' }), 1);
                await host.evaluate(async (el) => { el.removeAttribute('aria-label'); await el.updateComplete; });
                assert.equal(await host.getByRole(role).getAttribute('aria-label'), null);
            });
        }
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
