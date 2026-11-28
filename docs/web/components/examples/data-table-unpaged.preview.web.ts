import { defineWebPreview } from '../../../.vitepress/theme/components/defineWebPreview';
import { mountExample } from './data-table-unpaged.example';
import source from './data-table-unpaged.example.ts?raw';
export default defineWebPreview({
    label: 'Every Row',
    title: 'Every Row',
    layout: 'plain',
    language: 'ts',
    code:
        source +
        '\n// Mount inside <div id="example"><pk-data-table><pk-button slot="selection-actions" size="sm">Move</pk-button></pk-data-table></div>\nmountExample(document.querySelector<HTMLElement>("#example")!);',
    html: '<pk-data-table><pk-button slot="selection-actions" size="sm">Move</pk-button></pk-data-table>',
    enhance: mountExample,
});
