/** Pressing a control in a long or wide pk-editable-table must reach that control and leave the page where it is. */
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
    optimizeDeps: { entries: ['tests/table-pointer.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

const title = { name: 'title', label: 'Title', type: 'text' };
const note = { name: 'note', label: 'Note', type: 'custom' };
const extras = { name: 'extras', label: 'Extras', type: 'custom' };
const color = { name: 'color', label: 'Color', type: 'color' };
const wide = [...Array.from({ length: 16 }, (_, index) => ({ name: `text${index}`, label: `Column ${index}`, type: 'text' })), { name: 'visible', label: 'Visible', type: 'lightswitch' }];

async function run(engine) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    try {
        const page = await browser.newPage({ viewport: { width: 700, height: 600 } });
        page.setDefaultTimeout(5000);
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto(`${server.resolvedUrls.local[0]}tests/table-pointer.html`);

        const table = page.locator('#table');
        const settle = () => page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)));
        const scroll = () => page.evaluate(() => [Math.round(scrollX), Math.round(scrollY)]);
        // Presses at coordinates, because Playwright's click scrolls and retries by itself.
        const press = async (x, y) => {
            await page.mouse.move(x, y);
            await page.mouse.down();
            await page.waitForTimeout(50);
            await page.mouse.up();
            await settle();
        };
        const center = (locator) => locator.evaluate((element) => {
            const box = element.getBoundingClientRect();
            return [box.x + (box.width / 2), box.y + (box.height / 2)];
        });
        const check = async (name, options, test) => {
            try {
                await page.reload();
                await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
                await page.evaluate((value) => window.resetFixture(value), options);
                await settle();
                await test();
                console.log(`PASS ${engine.name()}: ${name}`);
            } catch (error) {
                failures++;
                console.error(`FAIL ${engine.name()}: ${name}: ${error.message.replace(/\s+/g, ' ')}`);
            }
        };
        const scrollToRow = async (index) => {
            await table.locator('tbody tr').nth(index).evaluate((row) => row.scrollIntoView({ block: 'center' }));
            await settle();
        };

        await check('a custom cell’s button is clicked with the first row out of view', { columns: [title, note] }, async () => {
            await scrollToRow(30);
            const before = await scroll();
            await press(...await center(page.locator('button.note').nth(30)));
            assert.equal(await page.evaluate(() => window.clicks), 1);
            assert.deepEqual(await scroll(), before);
            assert.equal(await page.evaluate(() => document.activeElement.slot), 'cell:row30:note');
            assert.equal(await page.evaluate(() => document.activeElement.matches(':focus-visible')), false, 'a mouse click shows no focus ring');
        });
        for (const [name, selector] of [['link', 'a'], ['checkbox', 'input'], ['label', 'label span']]) {
            await check(`a custom cell’s ${name} is clicked with the first row out of view`, { columns: [title, extras] }, async () => {
                await scrollToRow(30);
                const before = await scroll();
                const cell = page.locator('[slot="cell:row30:extras"]');
                await press(...await center(cell.locator(selector)));
                assert.equal(selector === 'a' ? await page.evaluate(() => window.clicks) === 1 : await cell.locator('input').isChecked(), true);
                assert.deepEqual(await scroll(), before);
            });
        }
        const rows = () => page.evaluate(() => document.querySelector('#table').rows.map((row) => row.title).join());
        const focusedPart = () => page.evaluate(() => document.querySelector('#table').shadowRoot.activeElement?.localName ?? document.activeElement.localName);
        await check('an empty part of the table leaves its fields and the page alone', { columns: [title, note] }, async () => {
            await scrollToRow(30);
            const before = await scroll();
            const point = await table.locator('tbody tr').nth(30).locator('td.actions').evaluate((cell) => {
                const box = cell.getBoundingClientRect();
                return [box.x + 2, box.y + 2];
            });
            const values = await rows();
            await press(...point);
            await page.keyboard.type('x');
            assert.deepEqual(await scroll(), before);
            assert.equal(await focusedPart(), 'td');
            assert.equal(await rows(), values);
            await page.keyboard.press('Tab');
            assert.equal(await table.evaluate((element) => element.shadowRoot.querySelectorAll('td[tabindex], th[tabindex]').length), 0, 'the cell can only hold focus once');
        });
        for (const button of ['left', 'right']) {
            for (const from of ['outside the table', 'another cell']) {
                await check(`a heading doesn’t change a field (${button} button, from ${from})`, { columns: [title, note], count: 3 }, async () => {
                    if (from === 'another cell') {
                        await table.locator('tbody tr').nth(1).locator('input').click();
                    }
                    const values = await rows();
                    await page.mouse.move(...await center(table.getByText('Title', { exact: true }).first()));
                    await page.mouse.down({ button });
                    await page.mouse.up({ button });
                    await settle();
                    await page.keyboard.type('x');
                    assert.equal(await focusedPart(), 'th');
                    assert.equal(await rows(), values);
                });
            }
        }
        await check('a heading’s text can be selected', { columns: [title, note], count: 3 }, async () => {
            const heading = await table.getByText('Title', { exact: true }).first().boundingBox();
            await page.mouse.dblclick(heading.x + 12, heading.y + (heading.height / 2));
            assert.equal(await page.evaluate(() => {
                const selection = document.querySelector('#table').shadowRoot.getSelection?.() ?? getSelection();
                return selection.toString().trim();
            }), 'Title');
        });
        await check('the space around a field in a tall row edits that field', { columns: [title, note], count: 3 }, async () => {
            await table.locator('tbody td').evaluateAll((cells) => cells.forEach((cell) => { cell.style.height = '120px'; }));
            const point = async (index) => table.locator('tbody tr').nth(index).locator('td').first().evaluate((cell) => {
                const box = cell.getBoundingClientRect();
                return [box.x + (box.width / 2), box.y + 8];
            });
            await press(...await point(1));
            await page.keyboard.type('a');
            // A right press leaves focus on the cell, and the next press still has to reach its field.
            await page.mouse.move(...await point(2));
            await page.mouse.down({ button: 'right' });
            await page.mouse.up({ button: 'right' });
            await press(...await point(2));
            await page.keyboard.type('b');
            assert.equal(await rows(), 'Row 0,Row 1a,Row 2b');
        });
        await check('the space around a color field edits the color', { columns: [title, color], count: 3 }, async () => {
            await table.locator('tbody td').evaluateAll((cells) => cells.forEach((cell) => { cell.style.height = '120px'; }));
            const box = await table.locator('tbody tr').nth(1).locator('td').nth(1).boundingBox();
            await press(box.x + (box.width / 2), box.y + 8);
            await page.keyboard.type('ff5733');
            assert.equal(await page.evaluate(() => document.querySelector('#table').rows.map((row) => row.color).join()), ',#ff5733,');
        });
        for (const type of ['select', 'combobox', 'time']) {
            await check(`the space around a ${type} field focuses the control and not its hidden input`, { columns: [title, { name: 'choice', label: 'Choice', type }], count: 3 }, async () => {
                await table.locator('tbody td').evaluateAll((cells) => cells.forEach((cell) => { cell.style.height = '120px'; }));
                const box = await table.locator('tbody tr').nth(1).locator('td').nth(1).boundingBox();
                await press(box.x + (box.width / 2), box.y + 8);
                assert.equal(await table.evaluate((element) => element.shadowRoot.activeElement?.shadowRoot.activeElement?.matches(':not([aria-hidden])')), true);
            });
        }
        await check('a right press beside the field in use moves focus to its cell', { columns: [title, note], count: 3 }, async () => {
            await table.locator('tbody td').evaluateAll((cells) => cells.forEach((cell) => { cell.style.height = '120px'; }));
            const cell = table.locator('tbody tr').nth(1).locator('td').first();
            await cell.locator('input').click();
            const box = await cell.boundingBox();
            await page.mouse.move(box.x + (box.width / 2), box.y + 8);
            await page.mouse.down({ button: 'right' });
            await page.mouse.up({ button: 'right' });
            await settle();
            assert.equal(await focusedPart(), 'td');
        });
        await check('a custom cell’s element that can’t take focus doesn’t change a field', { columns: [title, { ...note, name: 'plain' }], count: 3 }, async () => {
            await page.evaluate(() => {
                const element = document.createElement('x-plain');
                element.slot = 'cell:row1:plain';
                element.textContent = 'Plain';
                document.querySelector('#table').append(element);
            });
            const values = await rows();
            await press(...await center(page.locator('x-plain')));
            await page.keyboard.type('x');
            assert.equal(await focusedPart(), 'td');
            assert.equal(await rows(), values);
        });
        await check('a text cell still takes focus', { columns: [title, note] }, async () => {
            await scrollToRow(30);
            await press(...await center(table.locator('tbody tr').nth(30).locator('pk-input')));
            await page.keyboard.press('End');
            await page.keyboard.type('!');
            assert.equal(await page.evaluate(() => document.querySelector('#table').rows[30].title), 'Row 30!');
        });
        await check('a lightswitch off the side doesn’t widen the page, and can be clicked', { columns: wide, count: 3 }, async () => {
            assert.ok(await table.locator('.et-scroll').evaluate((element) => element.scrollWidth > 900), 'the table scrolls');
            assert.equal(await page.evaluate(() => document.scrollingElement.scrollWidth), 700);
            await table.locator('.et-scroll').evaluate((element) => { element.scrollLeft = element.scrollWidth; });
            await settle();
            const lightswitch = table.locator('pk-lightswitch').nth(1);
            await press(...await center(lightswitch.locator('.switch')));
            assert.equal(await lightswitch.evaluate((element) => element.checked), true);
            assert.deepEqual(await scroll(), [0, 0]);
            await page.keyboard.press('Space');
            assert.equal(await lightswitch.evaluate((element) => element.checked), false, 'Space turns it off again');
        });

        const paste = async (text, { selected = '' } = {}) => {
            const input = table.locator('pk-color-input').first().locator('.hex-input');
            await page.locator('#source').fill(text);
            await page.locator('#source').press('ControlOrMeta+a');
            await page.locator('#source').press('ControlOrMeta+c');
            if (selected) {
                await input.fill(selected);
            }
            await input.focus();
            await page.keyboard.press('ControlOrMeta+a');
            await page.keyboard.press('ControlOrMeta+v');
            await settle();
            return [await page.evaluate(() => document.querySelector('#table').rows[0].color), await input.inputValue()];
        };
        for (const [text, expected] of [['#ff5733', 'ff5733'], ['#ff5733;', 'ff5733'], [' #FF5733 ', 'ff5733'], ['ff5733', 'ff5733'], ['#f53', 'f53'], ['#ff573380', 'ff5733']]) {
            await check(`paste “${text}” into a color`, { columns: [color], count: 1 }, async () => {
                assert.deepEqual(await paste(text), [`#${expected}`, expected]);
            });
        }
        await check('paste over a color', { columns: [color], count: 1 }, async () => {
            assert.deepEqual(await paste('#ff5733', { selected: '00aa11' }), ['#ff5733', 'ff5733']);
        });
        await check('paste a blank cell and a color', { columns: [color, { ...color, name: 'other' }], count: 1 }, async () => {
            await paste('\tff5733');
            const shown = await table.locator('.hex-input').evaluateAll((inputs) => inputs.map((input) => input.value));
            assert.deepEqual(shown, ['', 'ff5733']);
            assert.deepEqual(await page.evaluate(() => [document.querySelector('#table').rows[0].color, document.querySelector('#table').rows[0].other]), ['', 'ff5733']);
        });
        assert.deepEqual(errors, [], 'no browser exceptions');
    } finally {
        await browser.close();
    }
    return failures;
}

try {
    await server.listen();
    let failures = 0;
    // One at a time, because focus and scrolling are sensitive to a busy machine.
    for (const engine of [chromium, firefox, webkit]) {
        failures += await run(engine);
    }
    console.log(`${failures} failed (${built ? 'built package' : 'source'})`);
    process.exitCode = failures ? 1 : 0;
} finally {
    await server.close();
}
