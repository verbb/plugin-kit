import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(root);
const built = process.env.TEST_BUILT === '1';
const server = await createServer({
    configFile: false,
    root,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: Number(process.env.TEST_PORT || 0), fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/craft-dialog-layer.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

let browser;

try {
    await server.listen();
    browser = await ({ chromium, firefox, webkit }[process.env.TEST_BROWSER || 'chromium']).launch({
        headless: true,
        channel: process.env.CHROME_CHANNEL || undefined,
    });
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${server.resolvedUrls.local[0]}tests/craft-dialog-layer.html`);
    await page.locator('body[data-ready=true]').waitFor();

    for (const preview of [false, true]) {
        // Preview's shade predates Bulk Add and outlives its child picker.
        await page.evaluate(enabled => {
            document.querySelector('.modal-shade')?.remove();
            if (enabled) {
                const shade = document.createElement('div');
                shade.className = 'modal-shade';
                document.body.prepend(shade);
            }
        }, preview);

        for (let cycle = 0; cycle < 2; cycle++) {
            await page.getByRole('button', { name: 'Open Bulk', exact: true }).click();
            await page.waitForFunction(() => document.querySelector('pk-dialog').shadowRoot.querySelector('dialog').matches(':modal'));
            await page.getByRole('button', { name: 'Choose asset', exact: true }).click();
            await page.waitForFunction(() => !document.querySelector('pk-dialog').shadowRoot.querySelector('dialog').matches(':modal'), null, { timeout: 3000 });
            // The picker is outside the dialog, so the dialog's scroll lock must not stop it scrolling.
            await page.locator('#list').hover();
            await page.mouse.wheel(0, 200);
            await page.waitForFunction(() => document.querySelector('#list').scrollTop > 0, null, { timeout: 3000 });
            // Craft removes its own lock as soon as any of its modals or slideouts closes, so the page can't rely on it.
            const pageTop = await page.evaluate(() => scrollY);
            await page.mouse.move(5, 5);
            await page.mouse.wheel(0, 200);
            await page.waitForTimeout(200);
            assert.equal(await page.evaluate(() => scrollY), pageTop, 'the page must stay still while the picker is open');
            // An entry can be created from the picker. Its Plugin Kit text boxes are in shadow roots, so the page only sees their hosts.
            const title = page.locator('#new-entry-title input');
            await title.click();
            await page.keyboard.type('Open nine to five');
            await page.keyboard.press('ArrowLeft');
            assert.deepEqual(await title.evaluate(input => [input.value, input.selectionStart]), ['Open nine to five', 16],
                'spaces and arrow keys must work in a text box above the dialog');
            await page.getByRole('button', { name: 'Cancel picker', exact: true }).click();
            await page.waitForFunction(() => document.querySelector('pk-dialog').shadowRoot.querySelector('dialog').matches(':modal'));
            assert.equal(await page.evaluate(() => document.documentElement.classList.contains('pk-scroll-lock')), true,
                'the page must be locked again once the picker closes');
            await page.getByRole('button', { name: 'Close Bulk', exact: true }).click();
            await page.waitForFunction(() => !document.querySelector('pk-dialog').open);
        }
    }

    // A dialog opened from the picker's selection must stay above the dialog that restores after the picker fades.
    await page.evaluate(() => document.querySelector('.modal-shade')?.remove());
    await page.getByRole('button', { name: 'Open Bulk', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('pk-dialog').shadowRoot.querySelector('dialog').matches(':modal'));
    await page.getByRole('button', { name: 'Choose asset', exact: true }).click();
    await page.waitForFunction(() => !document.querySelector('pk-dialog').shadowRoot.querySelector('dialog').matches(':modal'), null, { timeout: 3000 });
    await page.getByRole('button', { name: 'Select element', exact: true }).click();
    await page.waitForFunction(() => !document.querySelector('.modal'));
    await page.waitForFunction(() => document.querySelector('pk-dialog').shadowRoot.querySelector('dialog').matches(':modal'), null, { timeout: 3000 });
    await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => {
        const link = document.querySelector('#insert-link');
        const box = link.shadowRoot.querySelector('dialog').getBoundingClientRect();
        return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)?.closest('pk-dialog') === link;
    }), true, 'a dialog opened from a Craft picker must stay above the dialog restored after it');
    await page.getByRole('textbox', { name: 'URL' }).fill('https://example.com');
    assert.equal(await page.getByRole('textbox', { name: 'URL' }).inputValue(), 'https://example.com',
        'the dialog opened from a Craft picker must stay interactive');
    await page.getByRole('button', { name: 'Close link', exact: true }).click();
    await page.waitForFunction(() => !document.querySelector('#insert-link').open);
    await page.getByRole('button', { name: 'Close Bulk', exact: true }).click();
    await page.waitForFunction(() => !document.querySelector('pk-dialog').open);

    // Escape cancels an input method's conversion before it can close the dialog. Safari sends only the key code.
    await page.evaluate(() => document.querySelector('#insert-link').show());
    for (const composing of [{ isComposing: true, keyCode: 229 }, { keyCode: 229 }]) {
        await page.getByRole('textbox', { name: 'URL' }).evaluate((input, init) => {
            input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true, cancelable: true, ...init }));
        }, composing);
        assert.equal(await page.locator('#insert-link').evaluate(dialog => dialog.open), true,
            'cancelling a conversion must not close the dialog');
    }
    await page.getByRole('textbox', { name: 'URL' }).press('Escape');
    await page.waitForFunction(() => !document.querySelector('#insert-link').shadowRoot.querySelector('dialog').open);

    // Leaving and re-entering the top layer must not move focus to the close button, where Space closes the dialog.
    const url = page.getByRole('textbox', { name: 'URL' });
    const linkOpen = () => page.locator('#insert-link').evaluate(dialog => dialog.open);
    const linkIsModal = expected => page.waitForFunction(value => document.querySelector('#insert-link').shadowRoot.querySelector('dialog').matches(':modal') === value, expected, { timeout: 3000 });
    await page.evaluate(() => document.querySelector('#insert-link').show());
    await linkIsModal(true);
    await url.fill('one three');
    await url.evaluate(input => input.setSelectionRange(4, 4));
    await page.evaluate(() => document.querySelector('#choose').click());
    await linkIsModal(false);
    await page.keyboard.type('two ');
    await page.getByRole('button', { name: 'Cancel picker', exact: true }).click();
    await linkIsModal(true);
    await page.keyboard.type('and ');
    assert.equal(await url.inputValue(), 'one two and three', 'typing must continue at the caret when a Craft modal opens and closes');

    await url.evaluate(input => input.blur());
    await page.evaluate(() => document.querySelector('#choose').click());
    await linkIsModal(false);
    await page.getByRole('button', { name: 'Cancel picker', exact: true }).click();
    await linkIsModal(true);
    await page.keyboard.press('Space');
    await page.waitForTimeout(400);
    assert.equal(await linkOpen(), true, 'Space must not close the dialog when no control had focus');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('#insert-link').shadowRoot.querySelector('dialog').open);

    // With two dialogs open, the lower one returns first. It must not take what Craft focused in the upper one.
    await page.evaluate(() => document.querySelector('pk-dialog').show());
    await page.evaluate(() => document.querySelector('#insert-link').show());
    await linkIsModal(true);
    await url.fill('one ');
    await page.getByRole('button', { name: 'Close link', exact: true }).focus();
    await page.evaluate(() => document.querySelector('#choose').click());
    await linkIsModal(false);
    await page.evaluate(() => {
        const input = document.querySelector('#insert-link input');
        input.focus();
        input.setSelectionRange(4, 4);
        document.querySelector('.modal button').click();
    });
    await linkIsModal(true);
    await page.keyboard.type('two');
    assert.equal(await url.inputValue(), 'one two', 'a dialog over another must keep the control that Craft focused');
    await page.evaluate(async () => {
        await document.querySelector('#insert-link').hide();
        await document.querySelector('pk-dialog').hide();
    });

    await page.evaluate(async () => {
        const dialog = document.querySelector('pk-dialog');
        await dialog.show();
        const firstClose = dialog.hide();
        await dialog.hide();
        await dialog.show();
        await firstClose;
    });
    assert.equal(await page.locator('pk-dialog').first().evaluate(dialog => dialog.open && dialog.shadowRoot.querySelector('dialog').matches(':modal')), true,
        'an older close must not hide a reopened dialog');

    for (let cycle = 0; cycle < 5; cycle++) {
        await page.evaluate(async () => {
            const dialog = document.querySelector('pk-dialog');
            dialog.open = false;
            await dialog.updateComplete;
            dialog.open = true;
            await dialog.updateComplete;
        });
        await page.waitForTimeout(550);
        assert.equal(await page.locator('pk-dialog').first().evaluate(dialog => dialog.open && dialog.shadowRoot.querySelector('dialog').matches(':modal')), true,
            'declarative reopening must supersede the close animation');
    }

    await page.evaluate(async () => {
        const dialog = document.querySelector('pk-dialog');
        await dialog.hide();
        const opening = dialog.show();
        const closing = dialog.hide();
        await Promise.all([opening, closing]);
    });
    assert.equal(await page.locator('pk-dialog').first().evaluate(dialog => dialog.open || dialog.shadowRoot.querySelector('dialog').open), false,
        'closing during entry must not emit a late open state');
    assert.equal(await page.evaluate(() => document.body.style.overflow), '',
        'the page must scroll again after a dialog that was reopened while closing');

    assert.deepEqual(errors, []);
    console.log('PASS: Craft picker layering and scrolling, input method Escape, focus kept under a Craft modal, repeated dismissal, and interrupted dialog transitions');
} finally {
    await browser?.close();
    await server.close();
}
