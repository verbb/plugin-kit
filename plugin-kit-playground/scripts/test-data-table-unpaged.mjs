import assert from 'node:assert/strict';

// `pagination="none"` shows every matching row, replaces the pager with a record count, and keeps selection.
export async function testDataTableUnpaged(page) {
    const table = page.locator('#unpaged');
    const footer = table.locator('.footer-shell > .footer');
    await table.getByRole('cell', { name: 'Record 30', exact: true }).waitFor();
    assert.equal(await table.locator('tbody tr').count(), 30);
    assert.equal(await table.evaluate((el) => el.query.pageIndex), 0);
    assert.equal(await table.getByRole('navigation').count(), 0);
    assert.equal(await table.getByRole('button', { name: 'Previous', exact: true }).count(), 0);
    assert.equal(await table.getByRole('button', { name: 'Next', exact: true }).count(), 0);
    assert.equal(await footer.getByText('30 records', { exact: true }).isVisible(), true);

    // Search narrows the count, with a singular label for one record.
    await table.getByRole('searchbox', { name: 'Search', exact: true }).fill('Record 30');
    await page.waitForFunction(() => document.querySelector('#unpaged').query.search === 'Record 30');
    assert.equal(await table.locator('tbody tr').count(), 1);
    assert.equal(await footer.getByText('1 record', { exact: true }).isVisible(), true);
    await table.getByRole('searchbox').fill('');
    await page.waitForFunction(() => document.querySelector('#unpaged').query.search === '');
    assert.equal(await table.locator('tbody tr').count(), 30);

    // Selection keeps its reserved count and actions slot.
    await table.getByRole('cell', { name: 'Record 2', exact: true }).click();
    assert.deepEqual(await table.evaluate((el) => el.selectedKeys), [2]);
    assert.equal(await footer.getByText('1 selected', { exact: true }).isVisible(), true);
    assert.equal(await page.locator('#unpaged-bulk').isVisible(), true);
    await table.evaluate((el) => { el.selectedKeys = []; });

    // Consumers name their records through `labels`.
    await table.evaluate(async (el) => {
        el.labels = { total: '{total} fields', totalOne: '{total} field' };
        await el.updateComplete;
    });
    assert.equal(await footer.getByText('30 fields', { exact: true }).isVisible(), true);

    // Switching back to offset paging restores the pager and page length.
    await table.evaluate(async (el) => {
        el.pagination = 'offset';
        await el.updateComplete;
    });
    assert.equal(await table.locator('tbody tr').count(), 10);
    assert.equal(await table.getByRole('button', { name: 'Next', exact: true }).count(), 1);
    await table.evaluate(async (el) => {
        el.pagination = 'none';
        el.labels = {};
        await el.updateComplete;
    });

    // The shared query helper returns every match when paging is off.
    assert.deepEqual(
        await page.evaluate(() => {
            const rows = Array.from({ length: 4 }, (_, i) => ({ id: i + 1, name: `Row ${i + 1}` }));
            const query = { ...window.defaultDataTableQuery(), pageIndex: 1, pageSize: 2 };
            const columns = [{ id: 'name', label: 'Name' }];
            const paged = window.queryDataTable(rows, columns, [], query);
            const unpaged = window.queryDataTable(rows, columns, [], query, undefined, { paginate: false });
            return [paged.rows.map((row) => row.id), unpaged.rows.map((row) => row.id), unpaged.total, unpaged.hasNext];
        }),
        [[3, 4], [1, 2, 3, 4], 4, false],
    );
}
