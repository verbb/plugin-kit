import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'vite';

// The combobox input lives in a shadow root while the options are slotted from
// the light DOM. These checks guard the input's active-option reference, which
// screen readers use to announce the highlighted option while arrowing.

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(playground);
const built = process.env.TEST_BUILT === '1';
const server = await createServer({
    configFile: false,
    root: playground,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/combobox-active-option.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
});

async function mount(page, markup, setup) {
    await page.evaluate(async ({ markup, setup }) => {
        const fixture = document.querySelector('#fixture');
        fixture.innerHTML = markup;
        const host = fixture.firstElementChild;

        if (setup === 'async') {
            host.fetchOptions = (query) => new Promise((resolve) => {
                setTimeout(() => resolve([
                    { value: 'arjun', label: 'Arjun Mehta' },
                    { value: 'ava', label: 'Ava Thompson' },
                ].filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))), 50);
            });
        }

        await host.updateComplete;
    }, { markup, setup });
}

async function settle(page) {
    await page.evaluate(async () => {
        const host = document.querySelector('#fixture').firstElementChild;
        await host.updateComplete;
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
}

/** Describes what the focused input's active-option reference resolves to. */
async function activeOption(page) {
    await settle(page);

    return page.evaluate(() => {
        const host = document.querySelector('#fixture').firstElementChild;
        const input = host.shadowRoot.querySelector('.panel-input, .control-input');
        const target = input.ariaActiveDescendantElement;
        const highlighted = host.querySelector('pk-option[highlighted]')
            ?? host.shadowRoot.querySelector('.create-option.is-highlighted');

        return {
            focused: host.shadowRoot.activeElement === input,
            resolved: target ? (target.localName === 'pk-option' ? target.getLabel() : target.textContent.trim()) : null,
            matchesHighlight: Boolean(target) && target === highlighted,
            sharesTree: Boolean(target) && (target.getRootNode() === input.getRootNode() || target.getRootNode() === host.getRootNode()),
        };
    });
}

/** Chromium only: what the accessibility tree reports as the combobox's active descendant. */
async function axActiveDescendant(page, comboboxName) {
    const cdp = await page.context().newCDPSession(page);

    try {
        const { nodes } = await cdp.send('Accessibility.getFullAXTree');
        const combobox = nodes.find((node) => node.role?.value === 'combobox' && node.name?.value === comboboxName);
        assert.ok(combobox, `accessibility tree has combobox "${comboboxName}"`);
        const property = combobox.properties?.find((item) => item.name === 'activedescendant');
        const backendId = property?.value?.relatedNodes?.[0]?.backendDOMNodeId;
        // Text boxes can share their element's backend ID, so skip them.
        const target = nodes.find((node) => node.backendDOMNodeId === backendId
            && !['InlineTextBox', 'StaticText'].includes(node.role?.value));

        return target ? { role: target.role?.value, name: target.name?.value } : null;
    } finally {
        await cdp.detach();
    }
}

/** Status and empty messages must sit beside the listbox, which may only own options. */
async function messageOutsideListbox(page, selector, engine) {
    await settle(page);
    const state = await page.evaluate((selector) => {
        const host = document.querySelector('#fixture').firstElementChild;
        const message = host.shadowRoot.querySelector(selector);
        const listbox = host.shadowRoot.querySelector('[role="listbox"]');

        return {
            text: message?.textContent.trim() ?? null,
            insideListbox: Boolean(message?.closest('[role="listbox"]')),
            otherChildren: [...listbox.children]
                .filter((child) => child.localName !== 'slot' && child.getAttribute('role') !== 'option')
                .map((child) => child.className),
        };
    }, selector);
    assert.ok(state.text, `${selector} is shown`);
    assert.equal(state.insideListbox, false, `${selector} is outside the listbox`);
    assert.deepEqual(state.otherChildren, [], 'listbox only holds options');

    if (engine === 'chromium') {
        const cdp = await page.context().newCDPSession(page);

        try {
            const { nodes } = await cdp.send('Accessibility.getFullAXTree');
            const byId = new Map(nodes.map((node) => [node.nodeId, node]));
            const roles = [];
            const walk = (node) => {
                for (const id of node.childIds ?? []) {
                    const child = byId.get(id);
                    if (!child) continue;
                    roles.push(child.role?.value);
                    walk(child);
                }
            };
            nodes.filter((node) => node.role?.value === 'listbox').forEach(walk);
            assert.ok(!roles.includes('status'), 'accessibility tree has no status inside the listbox');
        } finally {
            await cdp.detach();
        }
    }

    return state.text;
}

async function arrowTo(page, input, comboboxName, engine) {
    await input.press('ArrowDown');
    const active = await activeOption(page);
    assert.ok(active.focused, 'focus stays on the input');
    assert.ok(active.resolved, 'input references the highlighted option');
    assert.ok(active.matchesHighlight, 'reference is the highlighted option');
    assert.ok(active.sharesTree, 'reference is reachable from the input');

    if (engine === 'chromium') {
        const expected = { role: 'option', name: active.resolved };
        let ax = null;

        // Chromium updates its accessibility tree after layout, so a freshly
        // rendered row can lag the DOM by a frame or two.
        for (let attempt = 0; attempt < 20; attempt++) {
            ax = await axActiveDescendant(page, comboboxName);

            if (ax?.role === expected.role && ax.name === expected.name) {
                break;
            }

            await page.waitForTimeout(50);
        }

        assert.deepEqual(ax, expected, 'accessibility tree announces the highlighted option');
    }

    return active.resolved;
}

try {
    await server.listen();

    for (const engine of [chromium, firefox, webkit]) {
        const browser = await engine.launch({ headless: true });
        const name = engine.name();

        try {
            const page = await browser.newPage();
            const errors = [];
            page.on('pageerror', (error) => errors.push(error.message));
            await page.goto(`${server.resolvedUrls.local[0]}tests/combobox-active-option.html`);
            await page.locator('body[data-ready="true"]').waitFor({ state: 'attached' });
            const value = () => page.locator('#fixture > *').evaluate((host) => host.value);

            // Static options: keyboard, selection state, mouse and clear.
            await mount(page, `<pk-combobox aria-label="Member" clearable>
                <pk-option value="arjun">Arjun Mehta (arjun)</pk-option>
                <pk-option value="ava">Ava Thompson (ava)</pk-option>
                <pk-option value="grace" disabled>Grace Liu (grace)</pk-option>
                <pk-option value="maya">Maya Chen (maya)</pk-option>
            </pk-combobox>`);
            let input = page.getByRole('combobox', { name: 'Member' });
            await input.click();
            await input.pressSequentially('a');
            await page.getByRole('listbox').waitFor({ state: 'visible' });
            assert.equal(await page.getByRole('option').count(), 4, 'each option is exposed once');
            assert.equal(await page.getByRole('option', { name: 'Grace Liu (grace)', disabled: true }).count(), 1, 'disabled option is exposed');
            const first = await arrowTo(page, input, 'Member', name);
            const second = await arrowTo(page, input, 'Member', name);
            assert.notEqual(first, second, 'reference follows the highlight');
            const third = await arrowTo(page, input, 'Member', name);
            assert.equal(third, 'Maya Chen (maya)', 'disabled options are skipped');
            await input.press('Enter');
            await page.getByRole('listbox').waitFor({ state: 'hidden' });
            assert.equal(await value(), 'maya');
            assert.equal((await activeOption(page)).resolved, null, 'reference clears when the list closes');
            await input.press('ArrowDown');
            await page.getByRole('listbox').waitFor({ state: 'visible' });
            assert.equal(await page.getByRole('option', { name: 'Maya Chen (maya)', selected: true }).count(), 1, 'chosen option is marked selected');
            await input.press('Escape');
            await page.getByRole('listbox').waitFor({ state: 'hidden' });
            await input.click();
            await page.getByRole('option', { name: 'Arjun Mehta (arjun)' }).click();
            await page.getByRole('listbox').waitFor({ state: 'hidden' });
            assert.equal(await value(), 'arjun', 'mouse selection');
            await page.getByRole('button', { name: 'Clear selection' }).click();
            assert.equal(await value(), '', 'clear button');
            await input.click();
            await input.pressSequentially('zzz');
            assert.equal(await messageOutsideListbox(page, '.empty', name), 'No options found.', 'empty message');
            await input.press('Escape');

            // The create row renders in the combobox's own shadow root.
            await mount(page, `<pk-combobox aria-label="Tag" allow-create>
                <pk-option value="news">News</pk-option>
            </pk-combobox>`);
            input = page.getByRole('combobox', { name: 'Tag' });
            await input.click();
            await input.pressSequentially('zebra');
            assert.equal(await arrowTo(page, input, 'Tag', name), 'Create "zebra"');

            // Popup mode keeps the search field inside the panel.
            await mount(page, `<pk-combobox aria-label="Status" popup-mode>
                <pk-option value="draft">Draft</pk-option>
                <pk-option value="live">Live</pk-option>
            </pk-combobox>`);
            await page.getByRole('button', { name: 'Status' }).click();
            input = page.getByRole('combobox', { name: 'Status' });
            await input.waitFor({ state: 'visible' });
            assert.equal(await arrowTo(page, input, 'Status', name), 'Draft');
            await input.press('Enter');
            assert.equal(await value(), 'draft', 'popup mode selection');

            // Async results arrive after typing.
            await mount(page, '<pk-combobox aria-label="Person" async></pk-combobox>', 'async');
            input = page.getByRole('combobox', { name: 'Person' });
            await input.click();
            await input.pressSequentially('a');
            await page.getByRole('option', { name: 'Ava Thompson' }).waitFor({ state: 'visible' });
            assert.equal(await arrowTo(page, input, 'Person', name), 'Arjun Mehta');
            assert.equal(await arrowTo(page, input, 'Person', name), 'Ava Thompson');
            await input.press('Enter');
            assert.equal(await value(), 'ava', 'async selection');
            await mount(page, '<pk-combobox aria-label="Person" async></pk-combobox>', 'async');
            await input.click();
            await input.pressSequentially('zz');
            // The message can show during the 200ms search debounce, before the fetch starts.
            await page.waitForTimeout(400);
            await page.locator('.async-status', { hasText: 'No matches for "zz".' }).waitFor({ timeout: 5000 });
            assert.equal(await messageOutsideListbox(page, '.async-status', name), 'No matches for "zz".', 'async status');

            // Autocomplete shares the same option element.
            await mount(page, `<pk-autocomplete aria-label="City">
                <pk-option value="Adelaide">Adelaide</pk-option>
                <pk-option value="Brisbane">Brisbane</pk-option>
                <pk-option value="Canberra">Canberra</pk-option>
            </pk-autocomplete>`);
            input = page.getByRole('combobox', { name: 'City' });
            await input.click();
            await input.pressSequentially('a');
            await page.getByRole('listbox').waitFor({ state: 'visible' });
            const city = await arrowTo(page, input, 'City', name);
            await input.press('Enter');
            assert.equal(await value(), city, 'autocomplete selection');

            // Select moves real focus to the options instead.
            await mount(page, `<pk-select aria-label="Size" value="m">
                <pk-option value="s">Small</pk-option>
                <pk-option value="m">Medium</pk-option>
                <pk-option value="l">Large</pk-option>
            </pk-select>`);
            await page.getByRole('combobox', { name: 'Size' }).click();
            await page.getByRole('listbox').waitFor({ state: 'visible' });
            await settle(page);
            await page.getByRole('option', { name: 'Medium', selected: true }).waitFor({ state: 'visible' });
            await page.keyboard.press('ArrowDown');
            await settle(page);
            assert.equal(
                await page.evaluate(() => document.activeElement?.localName === 'pk-option' && document.activeElement.getLabel()),
                'Large',
                'select focuses the next option',
            );
            await page.keyboard.press('Enter');
            await page.getByRole('listbox').waitFor({ state: 'hidden' });
            assert.equal(await value(), 'l', 'select keyboard selection');

            assert.deepEqual(errors, [], 'no browser exceptions');
            console.log(`PASS Combobox active option references (${name}, ${built ? 'built package' : 'source'})`);
        } finally {
            await browser.close();
        }
    }
} finally {
    await server.close();
}
