import timelineStyles from '@verbb/plugin-kit-web/styles/timeline.css?inline';
import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';

const icon = (path: string) => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${path}"/></svg>`;
const plus = icon('M7 2h2v5h5v2H9v5H7V9H2V7h5z');
const pause = icon('M4 2h3v12H4zM9 2h3v12H9z');
const pen = icon('M11 1l4 4-9 9-5 1 1-5z');

const item = (tone: string, svg: string, title: string, details: string, date: string, iso: string) => `    <li class="pk-timeline__item pk-timeline__item--${tone}">
        <span class="pk-timeline__icon" aria-hidden="true">${svg}</span>
        <div class="pk-timeline__body">
            <p class="pk-timeline__title">${title}</p>
            <p class="pk-timeline__details">${details}</p>
        </div>
        <time class="pk-timeline__date" datetime="${iso}">${date}</time>
    </li>`;

const markup = `<ol class="pk-timeline">
${item('amber', pause, '<strong>Mia Chen</strong> suspended this', 'Payment overdue', '4 Mar 2026', '2026-03-04')}
${item('blue', pen, '<strong>Sam Lee</strong> changed the dates', 'Ends 1 March 2027', '2 Mar 2026', '2026-03-02')}
${item('teal', plus, '<strong>Mia Chen</strong> granted this', 'From an order', '1 Mar 2026', '2026-03-01')}
</ol>`;

export default defineWebPreview({
    label: 'Timeline',
    title: 'Timeline',
    layout: 'plain',
    code: markup,
    html: `<style>${timelineStyles}</style>${markup}`,
});
