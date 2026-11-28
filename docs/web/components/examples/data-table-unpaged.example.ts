import '@verbb/plugin-kit-web/components/data-table.js';
import type { PkDataTable } from '@verbb/plugin-kit-web/components/data-table.js';

export function mountExample(root: HTMLElement): void {
    const table = root.querySelector<PkDataTable>('pk-data-table')!;
    table.label = 'Fields';
    table.pagination = 'none';
    table.selectable = true;
    table.labels = { total: '{total} fields', totalOne: '{total} field' };
    table.columns = [
        { id: 'name', label: 'Name', sortable: true },
        { id: 'handle', label: 'Handle', type: 'handle', sortable: true },
        { id: 'type', label: 'Type', sortable: true },
    ];
    table.rows = [
        { id: 1, name: 'Body', handle: 'body', type: 'CKEditor' },
        { id: 2, name: 'Featured Image', handle: 'featuredImage', type: 'Assets' },
        { id: 3, name: 'Summary', handle: 'summary', type: 'Plain Text' },
        { id: 4, name: 'Categories', handle: 'categories', type: 'Categories' },
        { id: 5, name: 'Author Bio', handle: 'authorBio', type: 'Plain Text' },
        { id: 6, name: 'Publish Date', handle: 'publishDate', type: 'Date' },
        { id: 7, name: 'Related Entries', handle: 'relatedEntries', type: 'Entries' },
    ];
}
