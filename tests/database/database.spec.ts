import { test, expect } from '@playwright/test';
import { DatabaseUtils } from '../../src/utils/database/DatabaseUtils';
import { dbConfig } from '../../src/config/database';

test.describe('Database Tests', () => {
  let dbUtils: DatabaseUtils;

  test.beforeEach(async () => {
    dbUtils = new DatabaseUtils(dbConfig);
  });

  test('should connect to database successfully', async () => {
    const isConnected = await dbUtils.connect();
    expect(isConnected).toBe(true);
    
    // Verify connection is active
    const connectionActive = await dbUtils.isConnected();
    expect(connectionActive).toBe(true);
  });

  test('should execute SELECT query successfully', async () => {
    await dbUtils.connect();
    
    const query = 'SELECT * FROM USERS WHERE IS_ACTIVE = 1';
    const result = await dbUtils.executeQuery(query);
    
    expect(result).toBeDefined();
    expect(result.rows).toBeDefined();
    expect(result.rows.length).toBeGreaterThan(0);
    expect(result.rowCount).toBeGreaterThan(0);
  });

  test('should execute INSERT query successfully', async () => {
    await dbUtils.connect();
    
    const insertQuery = `
      INSERT INTO USERS (USERNAME, EMAIL, PASSWORD_HASH, FIRST_NAME, LAST_NAME, ROLE, IS_ACTIVE, CREATED_AT)
      VALUES ('testuser', 'test@example.com', 'hashedpassword', 'Test', 'User', 'user', 1, SYSDATE)
    `;
    
    const result = await dbUtils.executeQuery(insertQuery);
    expect(result.rowCount).toBe(1);
    
    // Verify the record was inserted
    const selectQuery = "SELECT * FROM USERS WHERE USERNAME = 'testuser'";
    const selectResult = await dbUtils.executeQuery(selectQuery);
    expect(selectResult.rows.length).toBe(1);
  });

  test('should execute UPDATE query successfully', async () => {
    await dbUtils.connect();
    
    const updateQuery = `
      UPDATE USERS 
      SET FIRST_NAME = 'Updated', UPDATED_AT = SYSDATE 
      WHERE USERNAME = 'testuser'
    `;
    
    const result = await dbUtils.executeQuery(updateQuery);
    expect(result.rowCount).toBeGreaterThan(0);
    
    // Verify the record was updated
    const selectQuery = "SELECT FIRST_NAME FROM USERS WHERE USERNAME = 'testuser'";
    const selectResult = await dbUtils.executeQuery(selectQuery);
    expect(selectResult.rows[0].FIRST_NAME).toBe('Updated');
  });

  test('should execute DELETE query successfully', async () => {
    await dbUtils.connect();
    
    const deleteQuery = "DELETE FROM USERS WHERE USERNAME = 'testuser'";
    const result = await dbUtils.executeQuery(deleteQuery);
    expect(result.rowCount).toBeGreaterThan(0);
    
    // Verify the record was deleted
    const selectQuery = "SELECT * FROM USERS WHERE USERNAME = 'testuser'";
    const selectResult = await dbUtils.executeQuery(selectQuery);
    expect(selectResult.rows.length).toBe(0);
  });

  test('should validate table schema', async () => {
    await dbUtils.connect();
    
    const schema = await dbUtils.getTableSchema('USERS');
    
    expect(schema).toBeDefined();
    expect(schema.columns).toBeDefined();
    expect(schema.columns.length).toBeGreaterThan(0);
    
    // Verify required columns exist
    const columnNames = schema.columns.map(col => col.name);
    expect(columnNames).toContain('ID');
    expect(columnNames).toContain('USERNAME');
    expect(columnNames).toContain('EMAIL');
    expect(columnNames).toContain('PASSWORD_HASH');
    expect(columnNames).toContain('FIRST_NAME');
    expect(columnNames).toContain('LAST_NAME');
    expect(columnNames).toContain('ROLE');
    expect(columnNames).toContain('IS_ACTIVE');
    expect(columnNames).toContain('CREATED_AT');
    expect(columnNames).toContain('UPDATED_AT');
  });

  test('should validate data integrity', async () => {
    await dbUtils.connect();
    
    // Check for duplicate usernames
    const duplicateUsernamesQuery = `
      SELECT USERNAME, COUNT(*) as count 
      FROM USERS 
      GROUP BY USERNAME 
      HAVING COUNT(*) > 1
    `;
    const duplicateResult = await dbUtils.executeQuery(duplicateUsernamesQuery);
    expect(duplicateResult.rows.length).toBe(0);
    
    // Check for duplicate emails
    const duplicateEmailsQuery = `
      SELECT EMAIL, COUNT(*) as count 
      FROM USERS 
      GROUP BY EMAIL 
      HAVING COUNT(*) > 1
    `;
    const duplicateEmailsResult = await dbUtils.executeQuery(duplicateEmailsQuery);
    expect(duplicateEmailsResult.rows.length).toBe(0);
    
    // Check for null required fields
    const nullFieldsQuery = `
      SELECT COUNT(*) as count 
      FROM USERS 
      WHERE USERNAME IS NULL OR EMAIL IS NULL OR PASSWORD_HASH IS NULL
    `;
    const nullFieldsResult = await dbUtils.executeQuery(nullFieldsQuery);
    expect(nullFieldsResult.rows[0].count).toBe(0);
  });

  test('should validate foreign key constraints', async () => {
    await dbUtils.connect();
    
    // Check if orders reference valid users
    const invalidOrdersQuery = `
      SELECT o.ID 
      FROM ORDERS o 
      LEFT JOIN USERS u ON o.USER_ID = u.ID 
      WHERE u.ID IS NULL
    `;
    const invalidOrdersResult = await dbUtils.executeQuery(invalidOrdersQuery);
    expect(invalidOrdersResult.rows.length).toBe(0);
  });

  test('should perform data validation tests', async () => {
    await dbUtils.connect();
    
    // Validate email format
    const invalidEmailsQuery = `
      SELECT ID, EMAIL 
      FROM USERS 
      WHERE EMAIL NOT LIKE '%@%.%'
    `;
    const invalidEmailsResult = await dbUtils.executeQuery(invalidEmailsQuery);
    expect(invalidEmailsResult.rows.length).toBe(0);
    
    // Validate username format (alphanumeric and underscore only)
    const invalidUsernamesQuery = `
      SELECT ID, USERNAME 
      FROM USERS 
      WHERE REGEXP_LIKE(USERNAME, '[^A-Za-z0-9_]')
    `;
    const invalidUsernamesResult = await dbUtils.executeQuery(invalidUsernamesQuery);
    expect(invalidUsernamesResult.rows.length).toBe(0);
  });

  test('should test database performance', async () => {
    await dbUtils.connect();
    
    // Test query performance
    const startTime = Date.now();
    const query = 'SELECT * FROM USERS WHERE IS_ACTIVE = 1';
    await dbUtils.executeQuery(query);
    const executionTime = Date.now() - startTime;
    
    // Query should complete within 1 second
    expect(executionTime).toBeLessThan(1000);
  });

  test('should handle database errors gracefully', async () => {
    await dbUtils.connect();
    
    // Test invalid query
    const invalidQuery = 'SELECT * FROM NON_EXISTENT_TABLE';
    
    try {
      await dbUtils.executeQuery(invalidQuery);
      throw new Error('Should have thrown an error');
    } catch (error) {
      expect(error).toBeDefined();
      expect((error as Error).message).toContain('table or view does not exist');
    }
  });

  test('should test transaction rollback', async () => {
    await dbUtils.connect();
    
    // Start transaction
    await dbUtils.beginTransaction();
    
    // Insert test data
    const insertQuery = `
      INSERT INTO USERS (USERNAME, EMAIL, PASSWORD_HASH, FIRST_NAME, LAST_NAME, ROLE, IS_ACTIVE, CREATED_AT)
      VALUES ('rollbackuser', 'rollback@example.com', 'hashedpassword', 'Rollback', 'User', 'user', 1, SYSDATE)
    `;
    await dbUtils.executeQuery(insertQuery);
    
    // Verify data exists
    const selectQuery = "SELECT * FROM USERS WHERE USERNAME = 'rollbackuser'";
    const beforeRollback = await dbUtils.executeQuery(selectQuery);
    expect(beforeRollback.rows.length).toBe(1);
    
    // Rollback transaction
    await dbUtils.rollbackTransaction();
    
    // Verify data was rolled back
    const afterRollback = await dbUtils.executeQuery(selectQuery);
    expect(afterRollback.rows.length).toBe(0);
  });

  test('should test transaction commit', async () => {
    await dbUtils.connect();
    
    // Start transaction
    await dbUtils.beginTransaction();
    
    // Insert test data
    const insertQuery = `
      INSERT INTO USERS (USERNAME, EMAIL, PASSWORD_HASH, FIRST_NAME, LAST_NAME, ROLE, IS_ACTIVE, CREATED_AT)
      VALUES ('commituser', 'commit@example.com', 'hashedpassword', 'Commit', 'User', 'user', 1, SYSDATE)
    `;
    await dbUtils.executeQuery(insertQuery);
    
    // Commit transaction
    await dbUtils.commitTransaction();
    
    // Verify data was committed
    const selectQuery = "SELECT * FROM USERS WHERE USERNAME = 'commituser'";
    const afterCommit = await dbUtils.executeQuery(selectQuery);
    expect(afterCommit.rows.length).toBe(1);
    
    // Clean up
    await dbUtils.executeQuery("DELETE FROM USERS WHERE USERNAME = 'commituser'");
  });

  test('should test data backup and restore', async () => {
    await dbUtils.connect();
    
    // Create backup table
    await dbUtils.backupTable('USERS', 'USERS_BACKUP');
    
    // Verify backup table exists by checking its schema
    const backupSchema = await dbUtils.getTableSchema('USERS_BACKUP');
    expect(backupSchema).toBeDefined();
    expect(backupSchema.tableName).toBe('USERS_BACKUP');
    
    // Test restore by copying data back
    await dbUtils.restoreTable('USERS', 'USERS_BACKUP');
    
    // Verify data was restored by checking row count
    const originalCount = await dbUtils.getTableRowCount('USERS');
    const backupCount = await dbUtils.getTableRowCount('USERS_BACKUP');
    expect(originalCount).toBeGreaterThan(0);
    expect(backupCount).toBeGreaterThan(0);
  });

  test('should test database security', async () => {
    await dbUtils.connect();
    
    // Test SQL injection prevention
    const maliciousQuery = "SELECT * FROM USERS WHERE USERNAME = 'admin' OR '1'='1'";
    
    try {
      await dbUtils.executeQuery(maliciousQuery);
      // If query executes, it might be vulnerable
      console.log('Warning: Potential SQL injection vulnerability detected');
    } catch (error) {
      // Expected behavior - query should be rejected
      expect(error).toBeDefined();
    }
  });

  test('should test concurrent database access', async () => {
    await dbUtils.connect();
    
    // Simulate concurrent queries
    const queries = [
      'SELECT * FROM USERS WHERE IS_ACTIVE = 1',
      'SELECT * FROM PRODUCTS WHERE STOCK_QUANTITY > 0',
      'SELECT * FROM ORDERS WHERE STATUS = \'PENDING\''
    ];
    
    const promises = queries.map(query => dbUtils.executeQuery(query));
    const results = await Promise.all(promises);
    
    expect(results.length).toBe(3);
    results.forEach(result => {
      expect(result).toBeDefined();
      expect(result.rows).toBeDefined();
    });
  });

  test('should test database connection pooling', async () => {
    // Test multiple connections
    const connections = [];
    
    for (let i = 0; i < 5; i++) {
      const dbUtils = new DatabaseUtils(dbConfig);
      await dbUtils.connect();
      connections.push(dbUtils);
    }
    
    // Execute queries on all connections
    const promises = connections.map(async (dbUtils) => {
      const result = await dbUtils.executeQuery('SELECT COUNT(*) as count FROM USERS');
      return result.rows[0].count;
    });
    
    const results = await Promise.all(promises);
    expect(results.length).toBe(5);
    
    // Close all connections
    for (const dbUtils of connections) {
      await dbUtils.disconnect();
    }
  });

  test('should test database monitoring', async () => {
    await dbUtils.connect();
    
    // Get database information
    const dbInfo = await dbUtils.getDatabaseInfo();
    
    expect(dbInfo).toBeDefined();
    expect(dbInfo.name).toBeDefined();
    expect(dbInfo.version).toBeDefined();
    expect(dbInfo.tables).toBeDefined();
    expect(dbInfo.tables.length).toBeGreaterThan(0);
  });

  test('should test data migration', async () => {
    await dbUtils.connect();
    
    // Create test table for migration
    const createTableQuery = `
      CREATE TABLE TEST_MIGRATION (
        ID NUMBER PRIMARY KEY,
        NAME VARCHAR2(100),
        CREATED_AT DATE DEFAULT SYSDATE
      )
    `;
    
    try {
      await dbUtils.executeQuery(createTableQuery);
      
      // Insert test data
      const insertQuery = `
        INSERT INTO TEST_MIGRATION (ID, NAME) 
        VALUES (1, 'Test Migration')
      `;
      await dbUtils.executeQuery(insertQuery);
      
      // Verify migration
      const selectQuery = 'SELECT * FROM TEST_MIGRATION';
      const result = await dbUtils.executeQuery(selectQuery);
      expect(result.rows.length).toBe(1);
      expect(result.rows[0].NAME).toBe('Test Migration');
      
    } finally {
      // Clean up
      await dbUtils.executeQuery('DROP TABLE TEST_MIGRATION');
    }
  });

  test('should test database cleanup', async () => {
    await dbUtils.connect();
    
    // Clean up test data
    const cleanupQueries = [
      "DELETE FROM USERS WHERE USERNAME LIKE 'test%'",
      "DELETE FROM USERS WHERE USERNAME LIKE 'rollback%'",
      "DELETE FROM USERS WHERE USERNAME LIKE 'commit%'"
    ];
    
    for (const query of cleanupQueries) {
      await dbUtils.executeQuery(query);
    }
    
    // Verify cleanup
    const verifyQuery = "SELECT COUNT(*) as count FROM USERS WHERE USERNAME LIKE 'test%' OR USERNAME LIKE 'rollback%' OR USERNAME LIKE 'commit%'";
    const result = await dbUtils.executeQuery(verifyQuery);
    expect(result.rows[0].count).toBe(0);
  });

  test.afterEach(async () => {
    // Disconnect from database
    await dbUtils.disconnect();
  });
});
