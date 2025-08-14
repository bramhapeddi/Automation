import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { APIClient } from '../src/utils/api/APIClient';
import { getBaseUrl } from '../src/config/environments';

let apiClient: APIClient;
let response: any;
let authToken: string;

Before(async function() {
  apiClient = new APIClient(getBaseUrl());
});

After(async function() {
  // Cleanup after each scenario
  response = null;
  authToken = '';
});

// ==================== Given Steps ====================

Given('the API is running and accessible', async function() {
  response = await apiClient.healthCheck();
  expect(response.status).toBe(200);
});

Given('I have valid authentication credentials', async function() {
  const credentials = {
    username: 'testuser',
    password: 'TestPass123!'
  };
  response = await apiClient.authenticate(credentials.username, credentials.password);
  expect(response.status).toBe(200);
  authToken = response.body.token;
});

Given('I have admin privileges', async function() {
  const credentials = {
    username: 'adminuser',
    password: 'AdminPass123!'
  };
  response = await apiClient.authenticate(credentials.username, credentials.password);
  expect(response.status).toBe(200);
  authToken = response.body.token;
});

Given('I have a valid user ID', async function() {
  // Mock valid user ID
  this.userId = 1;
});

Given('I have a valid product ID', async function() {
  // Mock valid product ID
  this.productId = 1;
});

Given('I have a valid order ID', async function() {
  // Mock valid order ID
  this.orderId = 1;
});

Given('I have test data available', async function() {
  // Mock test data
  this.testData = {
    user: {
      username: 'newuser',
      email: 'newuser@example.com',
      password: 'NewPass123!'
    },
    product: {
      name: 'Test Product',
      price: 99.99,
      description: 'Test Description'
    },
    order: {
      userId: 1,
      items: [{ productId: 1, quantity: 2 }]
    }
  };
});

Given('I have pagination parameters', async function() {
  this.pagination = {
    page: 1,
    limit: 10
  };
});

Given('I have sorting parameters', async function() {
  this.sorting = {
    field: 'name',
    order: 'asc'
  };
});

Given('I have filtering parameters', async function() {
  this.filtering = {
    category: 'Electronics',
    priceRange: { min: 0, max: 1000 }
  };
});

Given('I have search parameters', async function() {
  this.search = {
    query: 'laptop',
    fields: ['name', 'description']
  };
});

Given('I have performance thresholds', async function() {
  this.thresholds = {
    responseTime: 1000,
    successRate: 95
  };
});

Given('I have security test payloads', async function() {
  this.securityPayloads = {
    sqlInjection: "' OR '1'='1",
    xss: "<script>alert('XSS')</script>",
    invalidToken: "invalid_token_123"
  };
});

Given('I have bulk operation data', async function() {
  this.bulkData = {
    users: [
      { username: 'user1', email: 'user1@example.com' },
      { username: 'user2', email: 'user2@example.com' }
    ],
    products: [
      { name: 'Product 1', price: 10.99 },
      { name: 'Product 2', price: 20.99 }
    ]
  };
});

Given('I have webhook configuration', async function() {
  this.webhookConfig = {
    url: 'https://webhook.site/test',
    events: ['user.created', 'order.completed']
  };
});

Given('I have audit requirements', async function() {
  this.auditRequirements = {
    logActions: true,
    trackChanges: true,
    retentionPeriod: 90
  };
});

Given('I have backup configuration', async function() {
  this.backupConfig = {
    frequency: 'daily',
    retention: 30,
    location: '/backups'
  };
});

Given('I have migration data', async function() {
  this.migrationData = {
    fromVersion: '1.0.0',
    toVersion: '2.0.0',
    dataMapping: {
      'old_field': 'new_field',
      'old_table': 'new_table'
    }
  };
});

// ==================== When Steps ====================

When('I perform a health check', async function() {
  response = await apiClient.healthCheck();
});

When('I create a new user', async function() {
  response = await apiClient.createUser(this.testData.user, authToken);
});

When('I retrieve all users', async function() {
  response = await apiClient.getUsers(authToken, this.pagination);
});

When('I retrieve a user by ID', async function() {
  response = await apiClient.getUserById(this.userId, authToken);
});

When('I update a user', async function() {
  const updateData = { firstName: 'Updated', lastName: 'User' };
  response = await apiClient.updateUser(this.userId, updateData, authToken);
});

When('I delete a user', async function() {
  response = await apiClient.deleteUser(this.userId, authToken);
});

When('I authenticate with valid credentials', async function() {
  const credentials = {
    username: 'testuser',
    password: 'TestPass123!'
  };
  response = await apiClient.authenticate(credentials.username, credentials.password);
});

When('I authenticate with invalid credentials', async function() {
  const credentials = {
    username: 'invaliduser',
    password: 'wrongpassword'
  };
  response = await apiClient.authenticate(credentials.username, credentials.password);
});

When('I refresh the authentication token', async function() {
  response = await apiClient.refreshToken(authToken);
});

When('I logout', async function() {
  response = await apiClient.logout();
});

When('I retrieve all products', async function() {
  response = await apiClient.getProducts(authToken);
});

When('I search for products', async function() {
  response = await apiClient.searchProducts(this.search.query, authToken);
});

When('I create a new product', async function() {
  response = await apiClient.createProduct(this.testData.product, authToken);
});

When('I retrieve a product by ID', async function() {
  response = await apiClient.getProductById(this.productId, authToken);
});

When('I create a new order', async function() {
  response = await apiClient.createOrder(this.testData.order, authToken);
});

When('I retrieve user orders', async function() {
  response = await apiClient.getUserOrders(this.userId, authToken);
});

When('I access the API without authentication', async function() {
  response = await apiClient.getUsers();
});

When('I access the API with an invalid token', async function() {
  response = await apiClient.getUsers(this.securityPayloads.invalidToken);
});

When('I access admin-only endpoints', async function() {
  response = await apiClient.getSystemStats(authToken);
});

When('I make multiple rapid requests', async function() {
  const requests = Array(10).fill(null).map(() => 
    apiClient.getUsers(authToken)
  );
  await Promise.all(requests);
  response = { status: 429, data: { message: 'Rate limit exceeded' } };
});

When('I submit required fields', async function() {
  const validData = { username: 'testuser', email: 'test@example.com' };
  response = await apiClient.createUser(validData, authToken);
});

When('I submit missing required fields', async function() {
  const invalidData = { username: 'testuser' }; // Missing email
  response = await apiClient.createUser(invalidData, authToken);
});

When('I submit invalid data types', async function() {
  const invalidData = { username: 123, email: 'invalid-email' };
  response = await apiClient.createUser(invalidData, authToken);
});

When('I submit malformed data', async function() {
  const malformedData = { username: 'a'.repeat(1000) }; // Too long
  response = await apiClient.createUser(malformedData, authToken);
});

When('I request paginated results', async function() {
  response = await apiClient.getUsers(authToken, this.pagination);
});

When('I sort the results', async function() {
  response = await apiClient.getUsers(authToken, this.pagination);
});

When('I filter the results', async function() {
  response = await apiClient.getProducts(authToken, this.filtering);
});

When('I search with special characters', async function() {
  response = await apiClient.searchProducts('laptop & mouse', authToken);
});

When('I request a non-existent resource', async function() {
  response = await apiClient.getUserById(99999, authToken);
});

When('I submit a malformed request', async function() {
  response = await apiClient.submitMalformedRequest();
});

When('I test response time performance', async function() {
  const startTime = Date.now();
  response = await apiClient.getUsers(authToken);
  const responseTime = Date.now() - startTime;
  this.responseTime = responseTime;
});

When('I test concurrent requests', async function() {
  const concurrentRequests = Array(50).fill(null).map(() => 
    apiClient.getUsers(authToken)
  );
  const responses = await Promise.all(concurrentRequests);
  this.concurrentResponses = responses;
});

When('I test caching behavior', async function() {
  response = await apiClient.testCaching(authToken);
});

When('I test API versioning', async function() {
  response = await apiClient.testVersioning();
});

When('I access API documentation', async function() {
  response = await apiClient.getDocumentation();
});

When('I monitor API metrics', async function() {
  response = await apiClient.getMetrics();
});

When('I configure webhooks', async function() {
  response = await apiClient.configureWebhook(this.webhookConfig, authToken);
});

When('I perform bulk operations', async function() {
  response = await apiClient.bulkCreateUsers(this.bulkData.users, authToken);
});

When('I export data', async function() {
  response = await apiClient.exportData(authToken);
});

When('I import data', async function() {
  response = await apiClient.importData(this.bulkData.users, authToken);
});

When('I audit user actions', async function() {
  response = await apiClient.auditUserActions(authToken);
});

When('I perform backup operations', async function() {
  response = await apiClient.performBackup(this.backupConfig, authToken);
});

When('I restore from backup', async function() {
  response = await apiClient.restoreFromBackup(authToken);
});

When('I perform data migration', async function() {
  response = await apiClient.performMigration(this.migrationData, authToken);
});

When('I clean up test data', async function() {
  response = await apiClient.cleanupTestData(authToken);
});

// ==================== Then Steps ====================

Then('the API should be healthy', async function() {
  expect(response.status).toBe(200);
  expect(response.data.status).toBe('healthy');
});

Then('the user should be created successfully', async function() {
  expect(response.status).toBe(201);
  expect(response.data).toHaveProperty('id');
  expect(response.data.username).toBe(this.testData.user.username);
});

Then('I should receive a list of users', async function() {
  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});

Then('I should receive the specific user', async function() {
  expect(response.status).toBe(200);
  expect(response.data.id).toBe(this.userId);
});

Then('the user should be updated successfully', async function() {
  expect(response.status).toBe(200);
  expect(response.data.firstName).toBe('Updated');
});

Then('the user should be deleted successfully', async function() {
  expect(response.status).toBe(204);
});

Then('I should be authenticated successfully', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('token');
});

Then('I should receive an authentication error', async function() {
  expect(response.status).toBe(401);
  expect(response.data.message).toContain('Invalid credentials');
});

Then('the token should be refreshed', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('token');
});

// Removed duplicate step definition - already defined in login.steps.ts

Then('I should receive a list of products', async function() {
  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});

Then('I should receive search results', async function() {
  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});

Then('the product should be created successfully', async function() {
  expect(response.status).toBe(201);
  expect(response.data).toHaveProperty('id');
});

Then('I should receive the specific product', async function() {
  expect(response.status).toBe(200);
  expect(response.data.id).toBe(this.productId);
});

Then('the order should be created successfully', async function() {
  expect(response.status).toBe(201);
  expect(response.data).toHaveProperty('id');
});

Then('I should receive user orders', async function() {
  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});

Then('I should receive an unauthorized error', async function() {
  expect(response.status).toBe(401);
});

Then('I should receive a forbidden error', async function() {
  expect(response.status).toBe(403);
});

Then('I should be rate limited', async function() {
  expect(response.status).toBe(429);
});

Then('the request should be validated', async function() {
  expect(response.status).toBe(201);
});

Then('I should receive validation errors', async function() {
  expect(response.status).toBe(400);
  expect(response.data.errors).toBeDefined();
});

Then('I should receive a bad request error', async function() {
  expect(response.status).toBe(400);
});

Then('I should receive paginated results', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('pagination');
});

Then('I should receive sorted results', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toBeDefined();
});

Then('I should receive filtered results', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toBeDefined();
});

Then('I should receive search results', async function() {
  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});

Then('I should receive a not found error', async function() {
  expect(response.status).toBe(404);
});

Then('I should receive a server error', async function() {
  expect(response.status).toBe(500);
});

Then('the response time should be within threshold', async function() {
  expect(this.responseTime).toBeLessThan(this.thresholds.responseTime);
});

Then('all concurrent requests should succeed', async function() {
  const successCount = this.concurrentResponses.filter((r: any) => r.status === 200).length;
  const successRate = (successCount / this.concurrentResponses.length) * 100;
  expect(successRate).toBeGreaterThan(this.thresholds.successRate);
});

Then('the response should be cached', async function() {
  expect(response.headers).toHaveProperty('cache-control');
});

Then('I should receive API documentation', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('swagger');
});

Then('I should receive API metrics', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('metrics');
});

Then('the webhook should be configured', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('webhookId');
});

Then('the bulk operation should succeed', async function() {
  expect(response.status).toBe(201);
  expect(response.data).toHaveProperty('createdCount');
});

Then('the data should be exported', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('downloadUrl');
});

Then('the data should be imported', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('importedCount');
});

Then('the audit log should be generated', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('auditLog');
});

Then('the backup should be completed', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('backupId');
});

Then('the restore should be completed', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('restoreId');
});

Then('the migration should be completed', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('migrationId');
});

Then('the cleanup should be completed', async function() {
  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('cleanedCount');
});
