import '@verbb/plugin-kit-web/components/code-block.js';

import type { PlaygroundSectionRendererMap } from '../../../catalog/types.js';

const TWIG = `{% set results = craft.compass.search('staff', craft.app.request.getQueryParam('q') ?? '', {
    facets: ['department', 'type'],
    filters: { department: ['Engineering', 'Design'] },
    hydrate: true,
}) %}

{% for result in results.hits %}
    <a href="{{ result.url }}">{{ result.title }}</a>
{% endfor %}`;

const RESPONSE = JSON.stringify({
    total: 12,
    queryTimeMs: 4,
    results: [
        { id: 2481, score: 18.4, data: { title: 'Priya Raman', department: 'Engineering', url: 'https://example.com/staff/priya-raman' } },
        { id: 2507, score: 15.9, data: { title: 'Tom Okafor', department: 'Design', url: 'https://example.com/staff/tom-okafor' } },
        { id: 2533, score: 12.2, data: { title: 'Mei Lin Chau', department: 'Engineering', url: 'https://example.com/staff/mei-lin-chau' } },
    ],
    facets: { department: { Engineering: 7, Design: 5 } },
}, null, 2);

/** Sets `code` as a property, so the samples keep their quotes and newlines without attribute escaping. */
function fill(preview: HTMLElement, markup: string, codes: string[] = []): void {
    const wrap = document.createElement('div');
    wrap.style.display = 'grid';
    wrap.style.gap = '1rem';
    wrap.style.maxWidth = '760px';
    wrap.innerHTML = markup;
    wrap.querySelectorAll('pk-code-block[data-code]').forEach((block) => {
        (block as HTMLElement & { code: string }).code = codes[Number((block as HTMLElement).dataset.code)];
    });
    preview.append(wrap);
}

/** Web component previews, one function per section id from codeBlockPlaygroundSpec. */
export const codeBlockWebSectionRenderers: PlaygroundSectionRendererMap = {
    dark(preview) {
        fill(preview, `<pk-code-block language="twig" data-code="0"></pk-code-block>`, [TWIG]);
    },
    light(preview) {
        fill(preview, `<pk-code-block language="twig" appearance="light" data-code="0"></pk-code-block>`, [TWIG]);
    },
    narrow(preview) {
        fill(preview, `
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,380px));gap:1rem;align-items:start">
                <pk-code-block language="twig" data-code="0"></pk-code-block>
                <pk-code-block language="twig" wrap data-code="0"></pk-code-block>
            </div>
        `, [TWIG]);
    },
    header(preview) {
        fill(preview, `
            <pk-code-block language="twig" label="templates/search/index.twig" data-code="0"></pk-code-block>
            <pk-code-block language="json" label="Response" max-height="220px" data-code="1"></pk-code-block>
        `, [TWIG, RESPONSE]);
    },
    oneLine(preview) {
        fill(preview, `
            <pk-code-block language="shell" code="php craft queue/listen --verbose"></pk-code-block>
            <pk-code-block language="http" code="GET https://example.test/actions/compass/search/search?index=staff&amp;q=example"></pk-code-block>
            <pk-code-block language="twig" appearance="light" code="{{ craft.compass.autocomplete('#site-search', 'staff') }}"></pk-code-block>
        `);
    },
};
