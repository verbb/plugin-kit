// Element Select runs on Craft's own control panel scripts, so this needs a Craft site rather than the playground:
//
//   CRAFT_CP_URL=https://my-site.ddev.site/admin npm run test:element-select
//
// The site needs at least two entries and two users. Unless it signs you in by itself, set CRAFT_STORAGE_STATE to a
// Playwright storage state file for a signed-in admin. Nothing on the site is changed.
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const cpUrl = process.env.CRAFT_CP_URL;

if (!cpUrl) {
    console.error('Set CRAFT_CP_URL to the control panel of a Craft site with two entries and two users.');
    process.exit(1);
}

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../plugin-kit-web');
const { build } = createRequire(`${web}/package.json`)('esbuild');
const bundle = await build({
    stdin: {
        contents: 'import * as kit from "./src/components/element-select/index.ts"; window.createPicker = kit.createElementSelectorModal;',
        resolveDir: web,
    },
    bundle: true,
    format: 'iife',
    write: false,
    tsconfigRaw: { compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false } },
});

const ENTRY = 'craft\\elements\\Entry';
const USER = 'craft\\elements\\User';
const MODAL = '.elementselectormodal:visible';
const ROWS = `${MODAL} .elements [data-id]:is(tr, li)`;

const browser = await chromium.launch({ headless: process.env.HEADLESS !== '0' });
let passed = 0;

const check = (name, ok, detail) => {
    if (!ok) {
        throw new Error(`${name}: ${JSON.stringify(detail)}`);
    }

    passed++;
};

try {
    const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        ignoreHTTPSErrors: true,
        storageState: process.env.CRAFT_STORAGE_STATE || undefined,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(`${cpUrl.replace(/\/$/, '')}/dashboard`, { waitUntil: 'load' });
    check('signed in to the control panel', await page.evaluate(() => Boolean(window.Craft?.BaseElementSelectorModal)), page.url());
    await page.addScriptTag({ content: bundle.outputFiles[0].text });

    const settle = async () => {
        await page.waitForTimeout(200);
        await page.waitForFunction(() => window.modal.elementIndex?.view && !window.modal.elementIndex.isIndexBusy);
        await page.waitForTimeout(200);
    };
    const picks = () => page.evaluate(() => [...window.modal.picks.keys()].map(Number));
    const pickRow = async (index) => {
        const row = page.locator(`${ROWS}:not(.disabled)`).nth(index);
        const id = Number(await row.getAttribute('data-id'));
        await row.click({ position: { x: 14, y: 14 } });
        // Craft reports a selection on the next frame.
        await page.waitForTimeout(100);

        return id;
    };
    const search = async (text) => {
        await page.evaluate((value) => window.modal.elementIndex.$search.val(value).trigger('input'), text);
        await page.waitForTimeout(700);
        await settle();
    };
    const chooseType = async (type) => {
        await page.selectOption('.pk-element-selector__type select', type);
        await page.waitForFunction((value) => window.modal.pane.elementType === value, type);
        await settle();
    };

    // The picker on its own.
    await page.evaluate(([ENTRY, USER]) => {
        window.modal = window.createPicker([{ type: ENTRY }, { type: USER }], {
            multiSelect: true,
            onSelect: (elements) => { window.chosen = elements.map(({ id, elementType }) => ({ id: Number(id), elementType })); },
        });
    }, [ENTRY, USER]);
    await settle();

    const entry = await pickRow(0);
    await chooseType(USER);
    check('lines the menu up with the sources', await page.evaluate(() => {
        const [menu, source] = ['.pk-element-selector__type select', '.sidebar .sel'].map((selector) => window.modal.$container.find(selector)[0].getBoundingClientRect());

        return Math.abs(menu.left - source.left) < 2 && Math.abs(menu.right - source.right) < 2 && menu.bottom < source.top;
    }));
    const user = await pickRow(0);
    check('keeps picks across types', (await picks()).join() === [entry, user].join(), await picks());

    await search('zz-no-such-element');
    check('keeps picks through a search', (await picks()).length === 2, await picks());
    await search('');
    check('marks the picked row again after a search', await page.evaluate(() => window.modal.elementIndex.getSelectedElements().length) === 1);

    await page.locator('.pk-element-selector__remove').first().click();
    check('removes a pick by its tag', (await picks()).join() === String(user), await picks());

    await page.locator(`${MODAL} .footer .submit`, { hasText: /\S/ }).last().click();
    await page.waitForFunction(() => window.chosen);
    check('hands over the pick with its type', await page.evaluate(([id, type]) => window.chosen.length === 1 && window.chosen[0].id === id && window.chosen[0].elementType === type, [user, USER]));
    await page.evaluate(() => window.modal.destroy());

    // Craft hides the sidebar when a type has one source, and puts it behind a button when there isn't much room.
    await page.evaluate(([ENTRY, USER]) => {
        window.modal = window.createPicker([{ type: USER, sources: ['*'] }, { type: ENTRY }], {});
    }, [ENTRY, USER]);
    await settle();
    check('keeps the sidebar for a type with one source', await page.locator(`${MODAL} .sidebar .sel`).isVisible());
    await page.setViewportSize({ width: 420, height: 900 });
    await page.waitForTimeout(500);
    check('moves the menu above the list when narrow', await page.evaluate(() => {
        const [menu, body] = ['.pk-element-selector__type', '.body'].map((selector) => window.modal.$container.find(selector)[0].getBoundingClientRect());

        return Math.abs(menu.width - body.width) < 2 && menu.bottom <= body.top + 1;
    }) && !(await page.locator(`${MODAL} .sidebar`).isVisible()));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(500);
    check('puts the menu back when there is room', await page.locator(`${MODAL} .sidebar .sel`).isVisible());
    await page.evaluate(() => { window.modal.quickHide(); window.modal.destroy(); });

    // One type is Craft's modal as it is.
    check('leaves the picker for one type alone', await page.evaluate((type) => {
        const modal = window.createPicker([{ type }], {});
        const plain = !modal.$container.hasClass('pk-element-selector');
        modal.quickHide();
        modal.destroy();

        return plain;
    }, ENTRY));
    await page.waitForTimeout(400);

    // The control.
    await page.evaluate(([ENTRY, USER, entry, user]) => {
        const form = document.createElement('form');
        form.id = 'pk-test';
        const select = document.createElement('pk-element-select');
        Object.assign(select, {
            elementTypes: [{ type: ENTRY }, { type: USER }],
            name: 'related',
            sortable: true,
            // The last one doesn't exist.
            value: [{ id: entry, type: ENTRY }, { id: user, type: USER }, { id: 99999999, type: ENTRY }],
        });
        window.changes = 0;
        select.addEventListener('pk-change', () => { window.changes++; });
        form.append(select);
        document.querySelector('#main').prepend(form);
        window.select = select;
    }, [ENTRY, USER, entry, user]);

    const chips = page.locator('pk-element-select .element');
    const state = () => page.evaluate(() => ({
        value: window.select.value.map(({ id }) => id),
        form: new FormData(document.querySelector('#pk-test')).getAll('related[]').map(Number),
        changes: window.changes,
    }));
    await chips.nth(1).waitFor();
    check('shows and submits elements of both types', (await state()).form.join() === [entry, user].join() && (await state()).changes === 0, await state());

    await page.evaluate(() => { window.firstChip = window.select.querySelector('.element'); window.select.elementTypes = window.select.elementTypes.map((type) => ({ ...type })); });
    await page.waitForTimeout(300);
    check('isn’t rebuilt by equal types', await page.evaluate(() => window.firstChip.isConnected));

    await page.locator('pk-element-select .btn.add').click();
    await page.locator(ROWS).first().waitFor();
    await page.waitForTimeout(400);
    check('can’t pick a chosen element again', await page.locator(`${ROWS}.disabled`).count() === 1);
    const second = await pickRow(0);
    await page.locator(`${MODAL} .footer .submit`, { hasText: /\S/ }).last().click();
    await chips.nth(2).waitFor();
    await page.waitForTimeout(600);
    let now = await state();
    check('adds in one change, keeping the element it can’t show', now.changes === 1 && now.value.includes(second) && now.value.includes(99999999), now);

    await chips.first().locator('.action-btn').click();
    await page.locator('.menu--disclosure:visible button', { hasText: 'Remove' }).click();
    await page.waitForTimeout(600);
    now = await state();
    check('removes from a chip’s menu', !now.value.includes(entry) && now.changes === 2, now);

    await page.evaluate(() => { window.select.disabled = true; });
    await page.locator('pk-element-select .btn.add').waitFor({ state: 'detached' });
    check('lists the elements without a button when disabled', await chips.count() === 2, await chips.count());

    await page.evaluate(() => window.select.remove());
    check('cleans up its picker', await page.locator('.pk-element-selector').count() === 0);
    check('no page errors', errors.length === 0, errors);

    console.log(`Element Select: ${passed} checks passed.`);
} finally {
    await browser.close();
}
