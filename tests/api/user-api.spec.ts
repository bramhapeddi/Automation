import { test, expect } from '@playwright/test';
import { APIClient } from '../../src/utils/api/APIClient';

test.describe('User API Tests', () => {
  let apiClient: APIClient;

  test.beforeAll(async ({ request }) => {
    apiClient = new APIClient('http://localhost:3001');
    // Initialize request context
    apiClient['requestContext'] = request;
  });

  test.describe('User Management API', () => {
    test('should create user successfully', async () => {
      const userData = {
        username: `testuser_${Date.now()}`,
        email: `test_${Date.now()}@example.com`,
        password: 'TestPass123!',
        firstName: 'John',
        lastName: 'Doe'
      };

      const response = await apiClient.post('/api/users', userData);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.username).toBe(userData.username);
      expect(response.body.email).toBe(userData.email);
      expect(response.body).not.toHaveProperty('password'); // Password should not be returned
    });

    test('should get user by ID', async () => {
      // First create a user
      const userData = {
        username: `testuser_${Date.now()}`,
        email: `test_${Date.now()}@example.com`,
        password: 'TestPass123!'
      };

      const createResponse = await apiClient.post('/api/users', userData);
      const userId = createResponse.body.id;

      // Then get the user
      const getResponse = await apiClient.get(`/api/users/${userId}`);

      expect(getResponse.status).toBe(200);
      expect(getResponse.body.id).toBe(userId);
      expect(getResponse.body.username).toBe(userData.username);
    });

    test('should update user successfully', async () => {
      // Create user first
      const userData = {
        username: `testuser_${Date.now()}`,
        email: `test_${Date.now()}@example.com`,
        password: 'TestPass123!'
      };

      const createResponse = await apiClient.post('/api/users', userData);
      const userId = createResponse.body.id;

      // Update user
      const updateData = {
        firstName: 'Jane',
        lastName: 'Smith',
        email: `updated_${Date.now()}@example.com`
      };

      const updateResponse = await apiClient.put(`/api/users/${userId}`, updateData);

      expect(updateResponse.status).toBe(200);
      expect(updateResponse.body.firstName).toBe(updateData.firstName);
      expect(updateResponse.body.lastName).toBe(updateData.lastName);
      expect(updateResponse.body.email).toBe(updateData.email);
    });

    test('should delete user successfully', async () => {
      // Create user first
      const userData = {
        username: `testuser_${Date.now()}`,
        email: `test_${Date.now()}@example.com`,
        password: 'TestPass123!'
      };

      const createResponse = await apiClient.post('/api/users', userData);
      const userId = createResponse.body.id;

      // Delete user
      const deleteResponse = await apiClient.delete(`/api/users/${userId}`);

      expect(deleteResponse.status).toBe(204);

      // Verify user is deleted
      const getResponse = await apiClient.get(`/api/users/${userId}`);
      expect(getResponse.status).toBe(404);
    });

    test('should return 400 for invalid user data', async () => {
      const invalidUserData = {
        username: '', // Invalid: empty username
        email: 'invalid-email', // Invalid: malformed email
        password: '123' // Invalid: too short password
      };

      const response = await apiClient.post('/api/users', invalidUserData);

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('errors');
      expect(Array.isArray(response.body.errors)).toBeTruthy();
    });
  });

  test.describe('Authentication API', () => {
    test('should authenticate with valid credentials', async () => {
      const credentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };

      const response = await apiClient.post('/api/auth/login', credentials);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user).toHaveProperty('id');
      expect(response.body.user).toHaveProperty('username');
    });

    test('should reject invalid credentials', async () => {
      const invalidCredentials = {
        username: 'nonexistentuser',
        password: 'wrongpassword'
      };

      const response = await apiClient.post('/api/auth/login', invalidCredentials);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('error');
    });

    test('should require authentication for protected endpoints', async () => {
      const response = await apiClient.get('/api/users/profile');

      expect(response.status).toBe(401);
    });

    test('should access protected endpoint with valid token', async () => {
      // First authenticate
      const loginResponse = await apiClient.post('/api/auth/login', {
        username: 'testuser',
        password: 'TestPass123!'
      });

      const token = loginResponse.body.token;
      apiClient.setAuthToken(token);

      // Access protected endpoint
      const profileResponse = await apiClient.get('/api/users/profile');

      expect(profileResponse.status).toBe(200);
      expect(profileResponse.body).toHaveProperty('id');
      expect(profileResponse.body).toHaveProperty('username');
    });
  });

  test.describe('API Performance Tests', () => {
    test('should meet performance requirements', async () => {
      const performance = await apiClient.measurePerformance({
        method: 'GET',
        url: '/api/users'
      }, 20);

      expect(performance.averageResponseTime).toBeLessThan(1000); // 1 second
      expect(performance.successRate).toBeGreaterThan(95); // 95% success rate
      expect(performance.errors).toHaveLength(0);
    });

    test('should handle concurrent requests', async () => {
      const loadTest = await apiClient.loadTest({
        method: 'GET',
        url: '/api/users'
      }, 10, 30); // 10 concurrent users for 30 seconds

      expect(loadTest.successfulRequests).toBeGreaterThan(loadTest.failedRequests);
      expect(loadTest.averageResponseTime).toBeLessThan(2000); // 2 seconds
      expect(loadTest.requestsPerSecond).toBeGreaterThan(5); // 5 RPS minimum
    });
  });

  test.describe('API Security Tests', () => {
    test('should not be vulnerable to common attacks', async () => {
      const securityTest = await apiClient.securityTest('/api/users');

      expect(securityTest.vulnerabilities).toHaveLength(0);

      if (securityTest.recommendations.length > 0) {
        console.log('Security recommendations:', securityTest.recommendations);
      }
    });

    test('should validate input properly', async () => {
      const maliciousInputs = [
        { username: "<script>alert('XSS')</script>" },
        { email: "'; DROP TABLE users; --" },
        { password: "admin' OR '1'='1" }
      ];

      for (const input of maliciousInputs) {
        const response = await apiClient.post('/api/users', input);

        // Should not return 500 (server error) for malicious input
        expect(response.status).not.toBe(500);

        // Should return 400 (bad request) for invalid input
        expect([400, 422]).toContain(response.status);
      }
    });
  });

  test.describe('API Schema Validation', () => {
    test('should return valid JSON schema for users', async () => {
      const userSchema = {
        type: 'object',
        required: ['id', 'username', 'email'],
        properties: {
          id: { type: 'number' },
          username: { type: 'string' },
          email: { type: 'string' },
          firstName: { type: 'string' },
          lastName: { type: 'string' },
          createdAt: { type: 'string' }
        }
      };

      const response = await apiClient.get('/api/users/1');
      const validation = await apiClient.validateResponse(response, {
        status: 200,
        schema: userSchema
      });

      expect(validation.valid).toBeTruthy();
      expect(validation.errors).toHaveLength(0);
    });
  });
});
