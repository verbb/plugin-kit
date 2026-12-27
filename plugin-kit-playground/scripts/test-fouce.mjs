/** Components must stay hidden until they load, then show at once, or after two seconds if they never load. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'vite';

const playground = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.dirname(playground);
const built = process.env.TEST_BUILT === '1';
const stylesheet = `${repo}/plugin-kit-web/${built ? 'dist/utilities' : 'src/styles/utilities'}/fouce.css`;
const server = await createServer({
    configFile: false,
    root: playground,
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, fs: { allow: [repo] } },
    optimizeDeps: { entries: ['tests/fouce.html'] },
    resolve: {
        alias: [{
            find: /^@verbb\/plugin-kit-web\/components\/(.+)\.js$/,
            replacement: `${repo}/plugin-kit-web/${built ? 'dist' : 'src'}/components/$1.${built ? 'js' : 'ts'}`,
        }],
    },
    plugins: [{
        name: 'fouce-stylesheet',
        configureServer: ({ middlewares }) => {
            middlewares.use('/fouce.css', async (request, response) => {
                response.setHeader('Content-Type', 'text/css');
                response.end(await readFile(stylesheet, 'utf8'));
            });
        },
    }],
});

// The components that have to be defined before each element can show.
const waitsFor = {
    component: ['pk-state-panel'],
    animated: ['pk-badge'],
    cloak: ['pk-badge'],
    'cloaked-component': ['pk-badge', 'pk-tooltip'],
};

async function open(browser) {
    const page = await browser.newPage();
    await page.goto(`${server.resolvedUrls.local[0]}tests/fouce.html`);
    await page.waitForFunction(() => window.load);

    return page;
}

async function run(engine) {
    const browser = await engine.launch({ headless: true });
    let failures = 0;
    const check = async (name, test) => {
        const label = `${engine.name()} (${built ? 'built package' : 'source'}): ${name}`;
        try {
            await test();
            console.log(`PASS ${label}`);
        } catch (error) {
            failures += 1;
            console.error(`FAIL ${label}\n  ${error.message}`);
        }
    };

    try {
        // The first load compiles the modules, which can take longer than the two seconds being tested.
        const warmUp = await open(browser);
        await warmUp.evaluate(() => window.load());
        await warmUp.close();

        const loaded = await open(browser);
        await loaded.waitForTimeout(300);
        await loaded.evaluate(() => window.load());
        await loaded.waitForTimeout(2500);
        const { changes, defined, animations } = await loaded.evaluate(() => ({
            changes: window.changes,
            defined: window.defined,
            animations: document.getElementById('animated').getAnimations().map((animation) => animation.animationName),
        }));

        for (const [id, tags] of Object.entries(waitsFor)) {
            await check(`${id} shows as soon as it loads`, () => {
                const ready = Math.max(...tags.map((tag) => defined[tag]));
                assert.ok(ready < 1500, `the components loaded too slowly to tell, after ${Math.round(ready)}ms`);
                assert.deepEqual(changes[id].map(({ visibility }) => visibility), ['hidden', 'visible']);
                const delay = changes[id][1].time - ready;
                // Allows for the 10ms between readings, and for whenDefined() resolving just after the change.
                assert.ok(delay > -50 && delay < 300, `it showed ${Math.round(delay)}ms after loading`);
            });
        }

        await check('the page’s own animation still runs', () => assert.deepEqual(animations, ['page-animation']));

        const failed = await open(browser);
        await failed.route('**/components/**', (route) => route.abort());
        assert.equal(await failed.evaluate(() => window.load().then(() => 'loaded', () => 'failed')), 'failed');
        await failed.waitForTimeout(2700);
        const fallback = await failed.evaluate(() => window.changes);

        for (const id of Object.keys(waitsFor)) {
            await check(`${id} shows after two seconds if it can't load`, () => {
                assert.deepEqual(fallback[id].map(({ visibility }) => visibility), ['hidden', 'visible']);
                const hidden = fallback[id][1].time - fallback[id][0].time;
                assert.ok(hidden > 1500 && hidden < 2500, `it was hidden for ${Math.round(hidden)}ms`);
            });
        }
    } finally {
        await browser.close();
    }

    return failures;
}

let failures = 0;
try {
    await server.listen();
    const results = await Promise.all([chromium, firefox, webkit].map(run));
    failures = results.reduce((total, count) => total + count, 0);
} finally {
    await server.close();
}
process.exitCode = failures ? 1 : 0;
