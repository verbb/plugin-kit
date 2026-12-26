/** Deleting or adding a pk-editable-table row must leave focus on a useful control, never on the page. */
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
    optimizeDeps: { entries: ['tests/editable-table-focus.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

const text = { name: 'title', label: 'Choice', type: 'text' };

async function run(engine) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    try {
        const page = await browser.newPage();
        page.setDefaultTimeout(5000);
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto(`${server.resolvedUrls.local[0]}tests/editable-table-focus.html`);
        await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });

        const table = page.locator('#table');
        const button = (name) => table.getByRole('button', { name, exact: true });
        const activate = (name, method) => (method === 'pointer' ? button(name).click() : button(name).press(method));
        const settle = () => page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 50)));
        const focusedName = () => page.evaluate(() => window.focusedName());
        const titles = () => page.evaluate(() => window.titles());
        const check = async (name, options, test) => {
            try {
                await page.reload();
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await page.evaluate((value) => window.resetFixture(value), options);
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };

        for (const method of ['Enter', 'Space', 'pointer']) {
            await check(`delete a middle row (${method})`, {}, async () => {
                await activate('Delete Beta', method);
                await settle();
                assert.equal(await titles(), 'Alpha|Gamma');
                assert.equal(await focusedName(), 'Delete Gamma');
            });
            await check(`delete the last row (${method})`, {}, async () => {
                await activate('Delete Gamma', method);
                await settle();
                assert.equal(await titles(), 'Alpha|Beta');
                assert.equal(await focusedName(), 'Add choice');
            });
            await check(`add a row and type (${method})`, {}, async () => {
                await activate('Add choice', method);
                await settle();
                await page.keyboard.type('Fun Run');
                assert.equal(await titles(), 'Alpha|Beta|Gamma|Fun Run');
                assert.equal(await page.evaluate(() => window.focusedCell()), '3,0');
            });
        }
        await check('delete the only row', { names: ['Alpha'] }, async () => {
            await activate('Delete Alpha', 'Enter');
            await settle();
            assert.equal(await focusedName(), 'Add choice');
        });
        await check('delete the last row of a table that can’t add rows', { allowAdd: false }, async () => {
            await activate('Delete Gamma', 'Enter');
            await settle();
            assert.equal(await focusedName(), 'Delete Beta');
        });
        await check('holding Enter deletes one row', {}, async () => {
            await button('Delete Alpha').focus();
            await page.keyboard.down('Enter');
            await settle();
            await page.keyboard.down('Enter');
            await page.keyboard.down('Enter');
            await page.keyboard.up('Enter');
            await settle();
            assert.equal(await titles(), 'Beta|Gamma');
        });
        await check('holding Tab moves past the delete buttons', {}, async () => {
            await table.getByRole('textbox', { name: 'Choice, Alpha', exact: true }).focus();
            const path = [];
            // Each row has at most four stops: its field, then its reorder, actions and delete buttons.
            for (let i = 0; i < 8 && path.at(-1) !== 'Choice, Gamma'; i++) {
                await page.keyboard.down('Tab');
                path.push(await focusedName());
            }
            await page.keyboard.up('Tab');
            assert.equal(path.at(-1), 'Choice, Gamma', path.join(' > '));
            // Safari's Tab skips buttons by default, so only the others stop at them.
            if (engine !== webkit) {
                assert.ok(path.includes('Delete Alpha') && path.includes('Delete Beta'), path.join(' > '));
            }
        });
        await check('a full table keeps focus on the add button', { maxRows: 3 }, async () => {
            await activate('Add choice', 'Enter');
            await settle();
            assert.equal(await titles(), 'Alpha|Beta|Gamma');
            assert.equal(await focusedName(), 'Add choice');
        });

        const options = [{ label: 'One', value: 'one' }];
        for (const type of ['textarea', 'number', 'handle', 'select', 'combobox', 'date', 'time', 'color', 'checkbox', 'radio', 'lightswitch']) {
            await check(`add a row starting with a ${type} cell`, { columns: [{ name: 'first', label: 'First', type, options }, text] }, async () => {
                await activate('Add choice', 'Enter');
                await settle();
                assert.equal(await page.evaluate(() => window.focusedCell()), '3,0');
                assert.equal(await table.locator('[open]').count(), 0, 'focusing the cell must not open its popup');
            });
        }
        await check('add a row starting with custom and static cells', {
            columns: [{ name: 'image', label: 'Image', type: 'custom' }, { name: 'state', label: 'State', type: 'label' }, text],
        }, async () => {
            await activate('Add choice', 'Enter');
            await settle();
            assert.equal(await page.evaluate(() => window.focusedCell()), '3,2');
        });
        await check('add a row with no built-in fields', { columns: [{ name: 'image', label: 'Image', type: 'custom' }] }, async () => {
            await activate('Add choice', 'Enter');
            await settle();
            assert.equal(await focusedName(), 'Add choice');
        });
        // Craft only sees the table as the focused element, and focuses it again when its modals close.
        const handBack = async () => {
            await page.evaluate(() => {
                const active = document.activeElement;
                active.blur();
                active.focus();
            });
            await settle();
        };
        await check('focus handed back to the table returns to the cell in use', {}, async () => {
            const cell = table.getByRole('textbox', { name: 'Choice, Beta', exact: true });
            await cell.click();
            await page.keyboard.press('End');
            await page.keyboard.type(' one');
            await handBack();
            await page.keyboard.type(' two');
            assert.equal(await titles(), 'Alpha|Beta one two|Gamma');
        });
        await check('focus handed back to a table whose custom cell is in use', { columns: [text, { name: 'notes', label: 'Notes', type: 'custom' }] }, async () => {
            const focused = await page.evaluate(() => {
                const table = document.querySelector('#table');
                const button = document.createElement('button');
                button.slot = 'cell:row1:notes';
                button.textContent = 'Edit notes';
                table.append(button);
                button.focus();
                table.focus();
                const kept = document.activeElement.localName;
                button.blur();
                table.focus();
                return [kept, document.activeElement.localName].join();
            });
            assert.equal(focused, 'button,button');
        });
        await check('focus handed back after the cell in use has gone', {}, async () => {
            await table.getByRole('textbox', { name: 'Choice, Gamma', exact: true }).click();
            await page.evaluate(async () => {
                const table = document.querySelector('#table');
                table.shadowRoot.activeElement.blur();
                table.rows = table.rows.slice(0, 2);
                await table.updateComplete;
                table.focus();
            });
            assert.equal(await page.evaluate(() => window.focusedCell()), '0,0');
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
