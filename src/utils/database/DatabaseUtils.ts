import { expect } from '@playwright/test';

export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  connectionTimeout?: number;
  queryTimeout?: number;
}

export interface QueryResult {
  rows: any[];
  rowCount: number;
  columns: string[];
  executionTime: number;
}

export interface TableSchema {
  tableName: string;
  columns: ColumnInfo[];
  primaryKey?: string;
  foreignKeys?: ForeignKeyInfo[];
}

export interface ColumnInfo {
  name: string;
  type: string;
  nullable: boolean;
  defaultValue?: any;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
}

export interface ForeignKeyInfo {
  columnName: string;
  referencedTable: string;
  referencedColumn: string;
}

export interface TestDataRecord {
  id?: number;
  [key: string]: any;
}

export class DatabaseUtils {
  private connection: any = null;
  private config: DatabaseConfig;

  constructor(config: DatabaseConfig) {
    this.config = config;
  }

  // ==================== Connection Management ====================

  async connect(): Promise<void> {
    try {
      // This is a mock implementation
      // In real implementation, you would use actual database drivers
      console.log(`Connecting to database: ${this.config.host}:${this.config.port}/${this.config.database}`);
      
      // Simulate connection
      this.connection = {
        host: this.config.host,
        port: this.config.port,
        database: this.config.database,
        username: this.config.username
      };
      
      console.log('Database connection established');
    } catch (error) {
      throw new Error(`Failed to connect to database: ${error}`);
    }
  }

  async disconnect(): Promise<void> {
    try {
      if (this.connection) {
        // Simulate disconnection
        this.connection = null;
        console.log('Database connection closed');
      }
    } catch (error) {
      throw new Error(`Failed to disconnect from database: ${error}`);
    }
  }

  async isConnected(): Promise<boolean> {
    return this.connection !== null;
  }

  // ==================== Query Execution ====================

  async executeQuery(query: string): Promise<QueryResult> {
    try {
      if (!this.connection) {
        throw new Error('Database not connected');
      }

      const startTime = Date.now();
      
      // Mock query execution
      const mockResult = this.mockQueryExecution(query);
      
      const endTime = Date.now();
      const executionTime = endTime - startTime;

      return {
        rows: mockResult.rows,
        rowCount: mockResult.rows.length,
        columns: mockResult.columns,
        executionTime
      };
    } catch (error) {
      throw new Error(`Query execution failed: ${error}`);
    }
  }

  async executeSelect(query: string): Promise<any[]> {
    const result = await this.executeQuery(query);
    return result.rows;
  }

  async executeInsert(query: string): Promise<number> {
    const result = await this.executeQuery(query);
    return result.rowCount;
  }

  async executeUpdate(query: string): Promise<number> {
    const result = await this.executeQuery(query);
    return result.rowCount;
  }

  async executeDelete(query: string): Promise<number> {
    const result = await this.executeQuery(query);
    return result.rowCount;
  }

  // ==================== Table Operations ====================

  async getTableSchema(tableName: string): Promise<TableSchema> {
    const query = `
      SELECT 
        column_name,
        data_type,
        is_nullable,
        column_default,
        CASE WHEN pk.column_name IS NOT NULL THEN true ELSE false END as is_primary_key
      FROM information_schema.columns c
      LEFT JOIN (
        SELECT kcu.column_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu 
          ON tc.constraint_name = kcu.constraint_name
        WHERE tc.constraint_type = 'PRIMARY KEY' 
          AND tc.table_name = $1
      ) pk ON c.column_name = pk.column_name
      WHERE c.table_name = $1
      ORDER BY ordinal_position
    `;

    const result = await this.executeQuery(query);
    
    const columns: ColumnInfo[] = result.rows.map((row: any) => ({
      name: row.column_name,
      type: row.data_type,
      nullable: row.is_nullable === 'YES',
      defaultValue: row.column_default,
      isPrimaryKey: row.is_primary_key
    }));

    return {
      tableName,
      columns,
      primaryKey: columns.find(col => col.isPrimaryKey)?.name || ''
    };
  }

  async getTableData(tableName: string, limit?: number): Promise<any[]> {
    const query = limit 
      ? `SELECT * FROM ${tableName} LIMIT ${limit}`
      : `SELECT * FROM ${tableName}`;
    
    return await this.executeSelect(query);
  }

  async insertRecord(tableName: string, data: TestDataRecord): Promise<number> {
    const columns = Object.keys(data);
    const placeholders = columns.map((_, index) => `$${index + 1}`).join(', ');
    
    const query = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES (${placeholders})`;
    
    return await this.executeInsert(query);
  }

  async updateRecord(tableName: string, data: TestDataRecord, whereClause: string): Promise<number> {
    const setClause = Object.keys(data).map((key, index) => `${key} = $${index + 1}`).join(', ');
    const query = `UPDATE ${tableName} SET ${setClause} WHERE ${whereClause}`;
    
    return await this.executeUpdate(query);
  }

  async deleteRecord(tableName: string, whereClause: string): Promise<number> {
    const query = `DELETE FROM ${tableName} WHERE ${whereClause}`;
    return await this.executeDelete(query);
  }

  async truncateTable(tableName: string): Promise<void> {
    const query = `TRUNCATE TABLE ${tableName}`;
    await this.executeQuery(query);
  }

  // ==================== Data Validation ====================

  async assertRecordExists(tableName: string, whereClause: string): Promise<void> {
    const query = `SELECT COUNT(*) as count FROM ${tableName} WHERE ${whereClause}`;
    const result = await this.executeSelect(query);
    
    const count = parseInt(result[0]?.count || '0');
    expect(count).toBeGreaterThan(0);
  }

  async assertRecordNotExists(tableName: string, whereClause: string): Promise<void> {
    const query = `SELECT COUNT(*) as count FROM ${tableName} WHERE ${whereClause}`;
    const result = await this.executeSelect(query);
    
    const count = parseInt(result[0]?.count || '0');
    expect(count).toBe(0);
  }

  async assertTableRowCount(tableName: string, expectedCount: number): Promise<void> {
    const query = `SELECT COUNT(*) as count FROM ${tableName}`;
    const result = await this.executeSelect(query);
    
    const count = parseInt(result[0]?.count || '0');
    expect(count).toBe(expectedCount);
  }

  async assertColumnValue(tableName: string, columnName: string, whereClause: string, expectedValue: any): Promise<void> {
    const query = `SELECT ${columnName} FROM ${tableName} WHERE ${whereClause}`;
    const result = await this.executeSelect(query);
    
    if (result.length === 0) {
      throw new Error(`No records found matching the where clause`);
    }
    
    const actualValue = result[0][columnName];
    expect(actualValue).toBe(expectedValue);
  }

  async assertTableSchema(tableName: string, expectedColumns: ColumnInfo[]): Promise<void> {
    const schema = await this.getTableSchema(tableName);
    
    expect(schema.columns.length).toBe(expectedColumns.length);
    
    for (let i = 0; i < expectedColumns.length; i++) {
      const expected = expectedColumns[i];
      const actual = schema.columns[i];
      
      expect(actual.name).toBe(expected.name);
      expect(actual.type).toBe(expected.type);
      expect(actual.nullable).toBe(expected.nullable);
    }
  }

  // ==================== Test Data Management ====================

  async createTestData(tableName: string, data: TestDataRecord[]): Promise<void> {
    for (const record of data) {
      await this.insertRecord(tableName, record);
    }
  }

  async cleanupTestData(tableName: string, whereClause?: string): Promise<void> {
    if (whereClause) {
      await this.deleteRecord(tableName, whereClause);
    } else {
      await this.truncateTable(tableName);
    }
  }

  async backupTable(tableName: string, backupTableName: string): Promise<void> {
    const query = `CREATE TABLE ${backupTableName} AS SELECT * FROM ${tableName}`;
    await this.executeQuery(query);
  }

  async restoreTable(tableName: string, backupTableName: string): Promise<void> {
    // Drop existing table
    await this.executeQuery(`DROP TABLE IF EXISTS ${tableName}`);
    
    // Restore from backup
    const query = `CREATE TABLE ${tableName} AS SELECT * FROM ${backupTableName}`;
    await this.executeQuery(query);
    
    // Drop backup table
    await this.executeQuery(`DROP TABLE ${backupTableName}`);
  }

  // ==================== Performance Testing ====================

  async measureQueryPerformance(query: string, iterations: number = 10): Promise<{
    averageTime: number;
    minTime: number;
    maxTime: number;
    totalTime: number;
  }> {
    const times: number[] = [];

    for (let i = 0; i < iterations; i++) {
      const result = await this.executeQuery(query);
      times.push(result.executionTime);
    }

    const totalTime = times.reduce((sum, time) => sum + time, 0);
    const averageTime = totalTime / times.length;
    const minTime = Math.min(...times);
    const maxTime = Math.max(...times);

    return {
      averageTime,
      minTime,
      maxTime,
      totalTime
    };
  }

  async assertQueryPerformance(query: string, maxExecutionTime: number): Promise<void> {
    const result = await this.executeQuery(query);
    expect(result.executionTime).toBeLessThan(maxExecutionTime);
  }

  // ==================== Security Testing ====================

  async testSQLInjection(tableName: string): Promise<{
    vulnerable: boolean;
    attacks: string[];
  }> {
    const attacks = [
      `'; DROP TABLE ${tableName}; --`,
      `' OR '1'='1`,
      `' UNION SELECT * FROM users --`,
      `'; INSERT INTO ${tableName} VALUES (1, 'hacked'); --`
    ];

    const vulnerableAttacks: string[] = [];

    for (const attack of attacks) {
      try {
        const query = `SELECT * FROM ${tableName} WHERE id = '${attack}'`;
        await this.executeQuery(query);
        vulnerableAttacks.push(attack);
      } catch (error) {
        // Expected to fail for secure databases
      }
    }

    return {
      vulnerable: vulnerableAttacks.length > 0,
      attacks: vulnerableAttacks
    };
  }

  // ==================== Utility Methods ====================

  async getDatabaseInfo(): Promise<{
    name: string;
    version: string;
    size: string;
    tables: string[];
  }> {
    const query = `
      SELECT 
        current_database() as name,
        version() as version,
        pg_size_pretty(pg_database_size(current_database())) as size
    `;
    
    const result = await this.executeSelect(query);
    const tables = await this.getTableList();
    
    return {
      name: result[0]?.name || '',
      version: result[0]?.version || '',
      size: result[0]?.size || '',
      tables
    };
  }

  async getTableList(): Promise<string[]> {
    const query = `
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `;
    
    const result = await this.executeSelect(query);
    return result.map((row: any) => row.table_name);
  }

  async getTableRowCount(tableName: string): Promise<number> {
    const query = `SELECT COUNT(*) as count FROM ${tableName}`;
    const result = await this.executeSelect(query);
    return parseInt(result[0]?.count || '0');
  }

  // ==================== Mock Methods (for testing) ====================

  private mockQueryExecution(query: string): {
    rows: any[];
    columns: string[];
  } {
    // Mock implementation for testing
    const mockData = {
      'SELECT * FROM users': {
        rows: [
          { id: 1, username: 'testuser1', email: 'test1@example.com' },
          { id: 2, username: 'testuser2', email: 'test2@example.com' }
        ],
        columns: ['id', 'username', 'email']
      },
      'SELECT COUNT(*) as count FROM users': {
        rows: [{ count: '2' }],
        columns: ['count']
      },
      'SELECT * FROM products': {
        rows: [
          { id: 1, name: 'Product 1', price: 100 },
          { id: 2, name: 'Product 2', price: 200 }
        ],
        columns: ['id', 'name', 'price']
      }
    };

    const mockResult = mockData[query as keyof typeof mockData] || {
      rows: [],
      columns: []
    };

    return mockResult;
  }

  // ==================== Error Handling ====================

  async handleDatabaseError(error: Error): Promise<void> {
    console.error(`Database operation failed: ${error.message}`);
    throw error;
  }

  // ==================== Transaction Management ====================

  async beginTransaction(): Promise<void> {
    await this.executeQuery('BEGIN');
  }

  async commitTransaction(): Promise<void> {
    await this.executeQuery('COMMIT');
  }

  async rollbackTransaction(): Promise<void> {
    await this.executeQuery('ROLLBACK');
  }

  async executeInTransaction(operations: (() => Promise<void>)[]): Promise<void> {
    try {
      await this.beginTransaction();
      
      for (const operation of operations) {
        await operation();
      }
      
      await this.commitTransaction();
    } catch (error) {
      await this.rollbackTransaction();
      throw error;
    }
  }
}

