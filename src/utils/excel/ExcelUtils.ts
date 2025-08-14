import * as XLSX from 'xlsx';
import * as fs from 'fs';

export interface ExcelRow {
  [key: string]: string | number | boolean;
}

export interface ExcelSheet {
  name: string;
  data: ExcelRow[];
}

export interface ExcelFile {
  filePath: string;
  sheets: ExcelSheet[];
}

export interface TestData {
  testCase: string;
  data: ExcelRow;
  expectedResult?: any;
}

export class ExcelUtils {
  private workbook: XLSX.WorkBook | null = null;
  private currentSheet: XLSX.WorkSheet | null = null;

  // ==================== File Operations ====================

  async loadExcelFile(filePath: string): Promise<void> {
    try {
      if (!fs.existsSync(filePath)) {
        throw new Error(`Excel file not found: ${filePath}`);
      }

      const buffer = fs.readFileSync(filePath);
      this.workbook = XLSX.read(buffer, { type: 'buffer' });
    } catch (error) {
      throw new Error(`Failed to load Excel file: ${error}`);
    }
  }

  async saveExcelFile(filePath: string): Promise<void> {
    try {
      if (!this.workbook) {
        throw new Error('No workbook loaded');
      }

      const buffer = XLSX.write(this.workbook, { type: 'buffer', bookType: 'xlsx' });
      fs.writeFileSync(filePath, buffer);
    } catch (error) {
      throw new Error(`Failed to save Excel file: ${error}`);
    }
  }

  async createExcelFile(filePath: string, sheets: ExcelSheet[]): Promise<void> {
    try {
      this.workbook = XLSX.utils.book_new();

      for (const sheet of sheets) {
        const worksheet = XLSX.utils.json_to_sheet(sheet.data);
        XLSX.utils.book_append_sheet(this.workbook, worksheet, sheet.name);
      }

      await this.saveExcelFile(filePath);
    } catch (error) {
      throw new Error(`Failed to create Excel file: ${error}`);
    }
  }

  // ==================== Sheet Operations ====================

  getSheetNames(): string[] {
    if (!this.workbook) {
      throw new Error('No workbook loaded');
    }
    return this.workbook.SheetNames;
  }

  async selectSheet(sheetName: string): Promise<void> {
    if (!this.workbook) {
      throw new Error('No workbook loaded');
    }

    if (!this.workbook.SheetNames.includes(sheetName)) {
      throw new Error(`Sheet '${sheetName}' not found`);
    }

    this.currentSheet = this.workbook.Sheets[sheetName];
  }

  async getSheetData(sheetName?: string): Promise<ExcelRow[]> {
    const targetSheet = sheetName ? this.workbook?.Sheets[sheetName] : this.currentSheet;
    
    if (!targetSheet) {
      throw new Error('No sheet selected or specified');
    }

    return XLSX.utils.sheet_to_json(targetSheet);
  }

  async getSheetHeaders(sheetName?: string): Promise<string[]> {
    const targetSheet = sheetName ? this.workbook?.Sheets[sheetName] : this.currentSheet;
    
    if (!targetSheet) {
      throw new Error('No sheet selected or specified');
    }

    const range = XLSX.utils.decode_range(targetSheet['!ref'] || 'A1');
    const headers: string[] = [];

    for (let col = range.s.c; col <= range.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
      const cell = targetSheet[cellAddress];
      headers.push(cell?.v || `Column${col + 1}`);
    }

    return headers;
  }

  // ==================== Data Operations ====================

  async getRowByIndex(rowIndex: number, sheetName?: string): Promise<ExcelRow | null> {
    const data = await this.getSheetData(sheetName);
    return data[rowIndex] || null;
  }

  async getRowByValue(columnName: string, value: string, sheetName?: string): Promise<ExcelRow | null> {
    const data = await this.getSheetData(sheetName);
    return data.find(row => row[columnName]?.toString() === value) || null;
  }

  async getRowsByCondition(condition: (row: ExcelRow) => boolean, sheetName?: string): Promise<ExcelRow[]> {
    const data = await this.getSheetData(sheetName);
    return data.filter(condition);
  }

  async addRow(rowData: ExcelRow, sheetName?: string): Promise<void> {
    const targetSheet = sheetName ? this.workbook?.Sheets[sheetName] : this.currentSheet;
    
    if (!targetSheet) {
      throw new Error('No sheet selected or specified');
    }

    const data = XLSX.utils.sheet_to_json(targetSheet);
    data.push(rowData);

    const newWorksheet = XLSX.utils.json_to_sheet(data);
    const sheetNameToUse = sheetName || this.workbook?.SheetNames[0];
    
    if (sheetNameToUse && this.workbook) {
      this.workbook.Sheets[sheetNameToUse] = newWorksheet;
    }
  }

  async updateRow(rowIndex: number, rowData: ExcelRow, sheetName?: string): Promise<void> {
    const targetSheet = sheetName ? this.workbook?.Sheets[sheetName] : this.currentSheet;
    
    if (!targetSheet) {
      throw new Error('No sheet selected or specified');
    }

    const data = XLSX.utils.sheet_to_json(targetSheet);
    if (rowIndex >= data.length) {
      throw new Error(`Row index ${rowIndex} out of bounds`);
    }

    data[rowIndex] = { ...(data[rowIndex] as ExcelRow || {}), ...rowData };
    const newWorksheet = XLSX.utils.json_to_sheet(data);
    const sheetNameToUse = sheetName || this.workbook?.SheetNames[0];
    
    if (sheetNameToUse && this.workbook) {
      this.workbook.Sheets[sheetNameToUse] = newWorksheet;
    }
  }

  async deleteRow(rowIndex: number, sheetName?: string): Promise<void> {
    const targetSheet = sheetName ? this.workbook?.Sheets[sheetName] : this.currentSheet;
    
    if (!targetSheet) {
      throw new Error('No sheet selected or specified');
    }

    const data = XLSX.utils.sheet_to_json(targetSheet);
    if (rowIndex >= data.length) {
      throw new Error(`Row index ${rowIndex} out of bounds`);
    }

    data.splice(rowIndex, 1);
    const newWorksheet = XLSX.utils.json_to_sheet(data);
    const sheetNameToUse = sheetName || this.workbook?.SheetNames[0];
    
    if (sheetNameToUse && this.workbook) {
      this.workbook.Sheets[sheetNameToUse] = newWorksheet;
    }
  }

  // ==================== Test Data Management ====================

  async getTestData(testCaseName: string, sheetName?: string): Promise<TestData[]> {
    const data = await this.getSheetData(sheetName);
    const testData: TestData[] = [];

    for (const row of data) {
      if (row['TestCase'] === testCaseName || row['testCase'] === testCaseName) {
        testData.push({
          testCase: testCaseName,
          data: row,
          expectedResult: row['ExpectedResult'] || row['expectedResult']
        });
      }
    }

    return testData;
  }

  async getAllTestData(sheetName?: string): Promise<TestData[]> {
    const data = await this.getSheetData(sheetName);
    const testData: TestData[] = [];

    for (const row of data) {
      const testCase = row['TestCase'] || row['testCase'];
      if (testCase) {
        testData.push({
          testCase: testCase.toString(),
          data: row,
          expectedResult: row['ExpectedResult'] || row['expectedResult']
        });
      }
    }

    return testData;
  }

  async createTestDataTemplate(filePath: string): Promise<void> {
    const templateData: ExcelRow[] = [
      {
        TestCase: 'TC001',
        Username: 'testuser1',
        Password: 'password123',
        ExpectedResult: 'Login successful',
        Environment: 'QA',
        Priority: 'High'
      },
      {
        TestCase: 'TC002',
        Username: 'invaliduser',
        Password: 'wrongpassword',
        ExpectedResult: 'Login failed',
        Environment: 'QA',
        Priority: 'Medium'
      }
    ];

    const sheets: ExcelSheet[] = [
      {
        name: 'TestData',
        data: templateData
      }
    ];

    await this.createExcelFile(filePath, sheets);
  }

  // ==================== Data Validation ====================

  async validateTestData(sheetName?: string): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    const data = await this.getSheetData(sheetName);
    const errors: string[] = [];

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      const rowNumber = i + 2; // Excel rows are 1-indexed, plus header row

      // Check for required fields
      if (!row['TestCase'] && !row['testCase']) {
        errors.push(`Row ${rowNumber}: Missing TestCase field`);
      }

      // Check for empty required fields
      const requiredFields = ['Username', 'Password'];
      for (const field of requiredFields) {
        if (row[field] === undefined || row[field] === null || row[field] === '') {
          errors.push(`Row ${rowNumber}: Missing required field '${field}'`);
        }
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  async validateExcelStructure(filePath: string): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];

    try {
      await this.loadExcelFile(filePath);
      
      const sheetNames = this.getSheetNames();
      if (sheetNames.length === 0) {
        errors.push('Excel file has no sheets');
      }

      for (const sheetName of sheetNames) {
        const headers = await this.getSheetHeaders(sheetName);
        if (headers.length === 0) {
          errors.push(`Sheet '${sheetName}' has no headers`);
        }
      }
    } catch (error) {
      errors.push(`Failed to validate Excel structure: ${error}`);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // ==================== Data Export/Import ====================

  async exportToCSV(filePath: string, sheetName?: string): Promise<void> {
    const data = await this.getSheetData(sheetName);
    const headers = await this.getSheetHeaders(sheetName);
    
    let csvContent = headers.join(',') + '\n';
    
    for (const row of data) {
      const rowValues = headers.map(header => {
        const value = row[header]?.toString() || '';
        return `"${value.replace(/"/g, '""')}"`;
      });
      csvContent += rowValues.join(',') + '\n';
    }

    fs.writeFileSync(filePath, csvContent);
  }

  async importFromCSV(csvFilePath: string, sheetName: string): Promise<void> {
    const csvContent = fs.readFileSync(csvFilePath, 'utf-8');
    const lines = csvContent.split('\n');
    
    if (lines.length < 2) {
      throw new Error('CSV file must have at least a header row and one data row');
    }

    const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
    const data: ExcelRow[] = [];

    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim()) {
        const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
        const row: ExcelRow = {};
        
        headers.forEach((header, index) => {
          row[header] = values[index] || '';
        });
        
        data.push(row);
      }
    }

    const worksheet = XLSX.utils.json_to_sheet(data);
    if (!this.workbook) {
      this.workbook = XLSX.utils.book_new();
    }
    
    this.workbook.Sheets[sheetName] = worksheet;
    this.workbook.SheetNames.push(sheetName);
  }

  // ==================== Utility Methods ====================

  async getRowCount(sheetName?: string): Promise<number> {
    const data = await this.getSheetData(sheetName);
    return data.length;
  }

  async getColumnCount(sheetName?: string): Promise<number> {
    const headers = await this.getSheetHeaders(sheetName);
    return headers.length;
  }

  async searchData(searchTerm: string, sheetName?: string): Promise<ExcelRow[]> {
    const data = await this.getSheetData(sheetName);
    return data.filter(row => 
      Object.values(row).some(value => 
        value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }

  async sortData(columnName: string, ascending: boolean = true, sheetName?: string): Promise<ExcelRow[]> {
    const data = await this.getSheetData(sheetName);
    return data.sort((a, b) => {
      const aValue = a[columnName]?.toString() || '';
      const bValue = b[columnName]?.toString() || '';
      
      if (ascending) {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
  }

  async getUniqueValues(columnName: string, sheetName?: string): Promise<string[]> {
    const data = await this.getSheetData(sheetName);
    const values = data.map(row => row[columnName]?.toString() || '');
    return [...new Set(values)].filter(value => value !== '');
  }

  // ==================== Error Handling ====================

  async handleExcelError(error: Error): Promise<void> {
    console.error(`Excel operation failed: ${error.message}`);
    throw error;
  }

  // ==================== Performance Methods ====================

  async measureLoadTime(filePath: string): Promise<number> {
    const startTime = Date.now();
    await this.loadExcelFile(filePath);
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureSaveTime(filePath: string): Promise<number> {
    const startTime = Date.now();
    await this.saveExcelFile(filePath);
    const endTime = Date.now();
    return endTime - startTime;
  }
}

