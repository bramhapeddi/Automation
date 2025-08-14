import { Page, Locator, expect } from '@playwright/test';

export interface TableRow {
  [key: string]: string;
}

export interface TableColumn {
  header: string;
  data: string[];
}

export interface TableData {
  headers: string[];
  rows: TableRow[];
}

export class TableUtils {
  constructor(private readonly page: Page) {}

  // ==================== Table Locator Methods ====================

  getTable(tableSelector: string): Locator {
    return this.page.locator(tableSelector);
  }

  getTableHeaderLocators(table: Locator): Locator {
    return table.locator('thead tr th, tr:first-child th, tr:first-child td');
  }

  getTableRows(table: Locator): Locator {
    return table.locator('tbody tr, tr:not(:first-child)');
  }

  getTableRow(table: Locator, rowIndex: number): Locator {
    return this.getTableRows(table).nth(rowIndex);
  }

  getTableCell(row: Locator, columnIndex: number): Locator {
    return row.locator('td, th').nth(columnIndex);
  }

  getTableCells(row: Locator): Locator {
    return row.locator('td, th');
  }

  // ==================== Table Data Extraction ====================

  async getTableHeaders(table: Locator): Promise<string[]> {
    const headerLocators = this.getTableHeaderLocators(table);
    const headerCount = await headerLocators.count();
    const headerTexts: string[] = [];

    for (let i = 0; i < headerCount; i++) {
      const header = headerLocators.nth(i);
      const text = await header.textContent();
      headerTexts.push(text?.trim() || '');
    }

    return headerTexts;
  }

  async getTableData(table: Locator): Promise<TableData> {
    const headers = await this.getTableHeaders(table);
    const rows = this.getTableRows(table);
    const rowCount = await rows.count();
    const tableRows: TableRow[] = [];

    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const cells = this.getTableCells(row);
      const cellCount = await cells.count();
      const rowData: TableRow = {};

      for (let j = 0; j < cellCount; j++) {
        const cell = cells.nth(j);
        const cellText = await cell.textContent();
        const header = headers[j] || `column_${j}`;
        rowData[header] = cellText?.trim() || '';
      }

      tableRows.push(rowData);
    }

    return {
      headers,
      rows: tableRows
    };
  }

  async getTableRowByText(table: Locator, searchText: string): Promise<Locator | null> {
    const rows = this.getTableRows(table);
    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const rowText = await row.textContent();
      if (rowText?.includes(searchText)) {
        return row;
      }
    }

    return null;
  }

  async getTableRowByIndex(table: Locator, rowIndex: number): Promise<TableRow | null> {
    const rows = this.getTableRows(table);
    const rowCount = await rows.count();

    if (rowIndex >= rowCount) {
      return null;
    }

    const row = rows.nth(rowIndex);
    const headers = await this.getTableHeaders(table);
    const cells = this.getTableCells(row);
    const cellCount = await cells.count();
    const rowData: TableRow = {};

    for (let j = 0; j < cellCount; j++) {
      const cell = cells.nth(j);
      const cellText = await cell.textContent();
      const header = headers[j] || `column_${j}`;
      rowData[header] = cellText?.trim() || '';
    }

    return rowData;
  }

  async getTableCellValue(table: Locator, rowIndex: number, columnIndex: number): Promise<string> {
    const row = this.getTableRow(table, rowIndex);
    const cell = this.getTableCell(row, columnIndex);
    const cellText = await cell.textContent();
    return cellText?.trim() || '';
  }

  async getTableCellByHeader(table: Locator, rowIndex: number, headerName: string): Promise<string> {
    const headers = await this.getTableHeaders(table);
    const columnIndex = headers.findIndex(header => 
      header.toLowerCase() === headerName.toLowerCase()
    );

    if (columnIndex === -1) {
      throw new Error(`Header '${headerName}' not found in table`);
    }

    return this.getTableCellValue(table, rowIndex, columnIndex);
  }

  // ==================== Table Search and Filter ====================

  async findRowsByText(table: Locator, searchText: string): Promise<TableRow[]> {
    const tableData = await this.getTableData(table);
    return tableData.rows.filter(row => 
      Object.values(row).some(value => 
        value.toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }

  async findRowsByColumnValue(table: Locator, columnName: string, value: string): Promise<TableRow[]> {
    const tableData = await this.getTableData(table);
    return tableData.rows.filter(row => 
      row[columnName]?.toLowerCase().includes(value.toLowerCase())
    );
  }

  async filterTableByColumn(columnName: string, filterValue: string): Promise<void> {
    const filterInput = this.page.getByTestId(`table-filter-${columnName.toLowerCase()}`);
    await filterInput.fill(filterValue);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(500); // Wait for filter to apply
  }

  async sortTableByColumn(columnName: string, direction: 'asc' | 'desc' = 'asc'): Promise<void> {
    const sortButton = this.page.getByTestId(`table-sort-${columnName.toLowerCase()}`);
    await sortButton.click();
    
    // If already sorted in the wrong direction, click again
    const currentDirection = await sortButton.getAttribute('data-sort-direction');
    if (currentDirection === direction) {
      await sortButton.click();
    }
  }

  // ==================== Table Actions ====================

  async clickTableRow(table: Locator, rowIndex: number): Promise<void> {
    const row = this.getTableRow(table, rowIndex);
    await row.click();
  }

  async clickTableCell(table: Locator, rowIndex: number, columnIndex: number): Promise<void> {
    const row = this.getTableRow(table, rowIndex);
    const cell = this.getTableCell(row, columnIndex);
    await cell.click();
  }

  async selectTableRow(table: Locator, rowIndex: number): Promise<void> {
    const row = this.getTableRow(table, rowIndex);
    const checkbox = row.locator('input[type="checkbox"]');
    await checkbox.check();
  }

  async selectAllTableRows(): Promise<void> {
    const selectAllCheckbox = this.page.getByTestId('select-all-rows');
    await selectAllCheckbox.check();
  }

  async deleteTableRow(table: Locator, rowIndex: number): Promise<void> {
    const row = this.getTableRow(table, rowIndex);
    const deleteButton = row.getByTestId('delete-row');
    await deleteButton.click();
    
    // Confirm deletion
    const confirmButton = this.page.getByRole('button', { name: /confirm|yes/i });
    await confirmButton.click();
  }

  async editTableRow(table: Locator, rowIndex: number): Promise<void> {
    const row = this.getTableRow(table, rowIndex);
    const editButton = row.getByTestId('edit-row');
    await editButton.click();
  }

  // ==================== Table Validation ====================

  async assertTableVisible(table: Locator): Promise<void> {
    await expect(table).toBeVisible();
  }

  async assertTableRowCount(table: Locator, expectedCount: number): Promise<void> {
    const rows = this.getTableRows(table);
    await expect(rows).toHaveCount(expectedCount);
  }

  async assertTableHasColumn(table: Locator, columnName: string): Promise<void> {
    const headers = await this.getTableHeaders(table);
    const hasColumn = headers.some(header => 
      header.toLowerCase() === columnName.toLowerCase()
    );
    expect(hasColumn).toBeTruthy();
  }

  async assertTableRowExists(table: Locator, expectedRow: Partial<TableRow>): Promise<void> {
    const tableData = await this.getTableData(table);
    const rowExists = tableData.rows.some(row => {
      return Object.entries(expectedRow).every(([key, value]) => 
        value && row[key]?.toLowerCase().includes(value.toLowerCase())
      );
    });
    expect(rowExists).toBeTruthy();
  }

  async assertTableRowNotExists(table: Locator, expectedRow: Partial<TableRow>): Promise<void> {
    const tableData = await this.getTableData(table);
    const rowExists = tableData.rows.some(row => {
      return Object.entries(expectedRow).every(([key, value]) => 
        value && row[key]?.toLowerCase().includes(value.toLowerCase())
      );
    });
    expect(rowExists).toBeFalsy();
  }

  async assertTableCellValue(table: Locator, rowIndex: number, columnIndex: number, expectedValue: string): Promise<void> {
    const actualValue = await this.getTableCellValue(table, rowIndex, columnIndex);
    expect(actualValue).toBe(expectedValue);
  }

  async assertTableSorted(table: Locator, columnName: string, direction: 'asc' | 'desc'): Promise<void> {
    const tableData = await this.getTableData(table);
    const columnIndex = tableData.headers.findIndex(header => 
      header.toLowerCase() === columnName.toLowerCase()
    );

    if (columnIndex === -1) {
      throw new Error(`Column '${columnName}' not found`);
    }

    const columnValues = tableData.rows.map(row => {
      const value = Object.values(row)[columnIndex];
      return value;
    });

    const sortedValues = [...columnValues].sort((a, b) => {
      if (direction === 'asc') {
        return a.localeCompare(b);
      } else {
        return b.localeCompare(a);
      }
    });

    expect(columnValues).toEqual(sortedValues);
  }

  // ==================== Table Pagination ====================

  async goToNextPage(): Promise<void> {
    const nextButton = this.page.getByTestId('pagination-next');
    await nextButton.click();
    await this.page.waitForTimeout(500);
  }

  async goToPreviousPage(): Promise<void> {
    const prevButton = this.page.getByTestId('pagination-prev');
    await prevButton.click();
    await this.page.waitForTimeout(500);
  }

  async goToPage(pageNumber: number): Promise<void> {
    const pageButton = this.page.getByTestId(`pagination-page-${pageNumber}`);
    await pageButton.click();
    await this.page.waitForTimeout(500);
  }

  async getCurrentPage(): Promise<number> {
    const currentPageElement = this.page.getByTestId('pagination-current');
    const pageText = await currentPageElement.textContent();
    return parseInt(pageText || '1');
  }

  async getTotalPages(): Promise<number> {
    const totalPagesElement = this.page.getByTestId('pagination-total');
    const pagesText = await totalPagesElement.textContent();
    return parseInt(pagesText || '1');
  }

  // ==================== Table Export ====================

  async exportTableToCSV(): Promise<string> {
    const exportButton = this.page.getByTestId('export-table-csv');
    await exportButton.click();
    
    const downloadPromise = this.page.waitForEvent('download');
    const download = await downloadPromise;
    
    return download.suggestedFilename();
  }

  async exportTableToExcel(): Promise<string> {
    const exportButton = this.page.getByTestId('export-table-excel');
    await exportButton.click();
    
    const downloadPromise = this.page.waitForEvent('download');
    const download = await downloadPromise;
    
    return download.suggestedFilename();
  }

  // ==================== Performance Testing ====================

  async measureTableLoadTime(table: Locator): Promise<number> {
    const startTime = Date.now();
    await this.assertTableVisible(table);
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureTableSortTime(columnName: string): Promise<number> {
    const startTime = Date.now();
    await this.sortTableByColumn(columnName);
    const endTime = Date.now();
    return endTime - startTime;
  }

  // ==================== Accessibility Testing ====================

  async assertTableAccessible(table: Locator): Promise<void> {
    // Check for proper table structure
    const tableElement = table.locator('table');
    await expect(tableElement).toBeVisible();

    // Check for proper headers
    const headers = await this.getTableHeaders(table);
    const headerCount = headers.length;
    expect(headerCount).toBeGreaterThan(0);

    // Check for proper ARIA attributes
    const tableWithAria = table.locator('[aria-label], [aria-labelledby]');
    const ariaCount = await tableWithAria.count();
    expect(ariaCount).toBeGreaterThan(0);
  }

  // ==================== Error Handling ====================

  async handleTableError(): Promise<void> {
    const errorElement = this.page.getByTestId('table-error');
    if (await errorElement.isVisible()) {
      const errorMessage = await errorElement.textContent();
      console.error(`Table error: ${errorMessage}`);
    }
  }

  // ==================== Utility Methods ====================

  async waitForTableToLoad(table: Locator, timeout = 10000): Promise<void> {
    await table.waitFor({ state: 'visible', timeout });
    
    // Wait for table content to load
    const loadingSpinner = this.page.getByTestId('table-loading');
    if (await loadingSpinner.isVisible()) {
      await loadingSpinner.waitFor({ state: 'hidden', timeout });
    }
  }

  async refreshTable(table: Locator): Promise<void> {
    const refreshButton = this.page.getByTestId('refresh-table');
    await refreshButton.click();
    await this.waitForTableToLoad(table);
  }

  async clearTableFilters(): Promise<void> {
    const clearFiltersButton = this.page.getByTestId('clear-table-filters');
    await clearFiltersButton.click();
    await this.page.waitForTimeout(500);
  }
}

