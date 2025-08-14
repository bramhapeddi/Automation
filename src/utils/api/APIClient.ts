
import { writeFileSync } from 'fs';
import { join } from 'path';

export interface APIRequest {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, string>;
  timeout?: number;
}

export interface APIResponse {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: any;
  url: string;
  responseTime: number;
}

export interface APITestCase {
  name: string;
  request: APIRequest;
  expectedResponse: {
    status: number;
    schema?: any;
    headers?: Record<string, string>;
    bodyContains?: string[];
    bodyNotContains?: string[];
  };
  setup?: () => Promise<void>;
  teardown?: () => Promise<void>;
}

export class APIClient {
  private baseURL: string;
  private authToken: string | null = null;
  private requestContext: any;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  // ==================== Authentication Methods ====================

  async authenticate(username: string, password: string): Promise<any> {
    try {
      const response = await this.post('/api/auth/login', { username, password });
      if (response.status === 200) {
        this.authToken = response.body.token;
        return response;
      } else {
        throw new Error(`Authentication failed: ${response.status}`);
      }
    } catch (error) {
      throw new Error(`Authentication error: ${(error as Error).message}`);
    }
  }

  async healthCheck(): Promise<any> {
    return this.get('/api/health');
  }

  async refreshToken(token: string): Promise<any> {
    return this.post('/api/auth/refresh', { token });
  }

  async setAuthToken(token: string): Promise<void> {
    this.authToken = token;
  }

  async logout(): Promise<any> {
    try {
      if (this.authToken) {
        const response = await this.post('/api/auth/logout', {});
        this.authToken = null;
        return response;
      }
      return { status: 200, body: { message: 'Already logged out' } };
    } catch (error) {
      console.error(`Logout error: ${(error as Error).message}`);
      return { status: 500, body: { error: 'Logout failed' } };
    }
  }

  // ==================== User Management Methods ====================

  async createUser(userData: any, token?: string): Promise<any> {
    return this.post('/api/users', userData, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async getUsers(token?: string, pagination?: any): Promise<any> {
    const params = pagination ? { page: pagination.page, limit: pagination.limit } : {};
    return this.get('/api/users', { params, headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async getUserById(userId: number, token?: string): Promise<any> {
    return this.get(`/api/users/${userId}`, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async updateUser(userId: number, userData: any, token?: string): Promise<any> {
    return this.put(`/api/users/${userId}`, userData, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async deleteUser(userId: number, token?: string): Promise<any> {
    return this.delete(`/api/users/${userId}`, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  // ==================== Product Management Methods ====================

  async getProducts(token?: string, filters?: any): Promise<any> {
    const params = filters ? { ...filters } : {};
    return this.get('/api/products', { params, headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async searchProducts(query: string, token?: string): Promise<any> {
    return this.get('/api/products/search', { params: { q: query }, headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async createProduct(productData: any, token?: string): Promise<any> {
    return this.post('/api/products', productData, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async getProductById(productId: number, token?: string): Promise<any> {
    return this.get(`/api/products/${productId}`, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  // ==================== Order Management Methods ====================

  async createOrder(orderData: any, token?: string): Promise<any> {
    return this.post('/api/orders', orderData, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async getUserOrders(userId: number, token?: string): Promise<any> {
    return this.get(`/api/orders/user/${userId}`, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  // ==================== System Methods ====================

  async getSystemStats(token?: string): Promise<any> {
    return this.get('/api/system/stats', { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  // ==================== Utility Methods ====================

  async submitMalformedRequest(): Promise<any> {
    return this.post('/api/invalid', { invalid: 'data' });
  }

  async testCaching(token?: string): Promise<any> {
    return this.get('/api/cache-test', { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async testVersioning(): Promise<any> {
    return this.get('/api/v1/test');
  }

  async getDocumentation(): Promise<any> {
    return this.get('/api/docs');
  }

  async getMetrics(): Promise<any> {
    return this.get('/api/metrics');
  }

  async configureWebhook(config: any, token?: string): Promise<any> {
    return this.post('/api/webhooks', config, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async bulkCreateUsers(users: any[], token?: string): Promise<any> {
    return this.post('/api/users/bulk', users, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async exportData(token?: string): Promise<any> {
    return this.get('/api/export', { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async importData(data: any, token?: string): Promise<any> {
    return this.post('/api/import', data, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async auditUserActions(token?: string): Promise<any> {
    return this.get('/api/audit', { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async performBackup(config: any, token?: string): Promise<any> {
    return this.post('/api/backup', config, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async restoreFromBackup(token?: string): Promise<any> {
    return this.post('/api/restore', {}, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async performMigration(migrationData: any, token?: string): Promise<any> {
    return this.post('/api/migrate', migrationData, { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  async cleanupTestData(token?: string): Promise<any> {
    return this.delete('/api/test-data', { headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  }

  // ==================== Request Methods ====================

  async get(url: string, options: Partial<APIRequest> = {}): Promise<APIResponse> {
    return this.executeRequest({
      method: 'GET',
      url,
      ...options
    });
  }

  async post(url: string, data: any, options: Partial<APIRequest> = {}): Promise<APIResponse> {
    return this.executeRequest({
      method: 'POST',
      url,
      body: data,
      ...options
    });
  }

  async put(url: string, data: any, options: Partial<APIRequest> = {}): Promise<APIResponse> {
    return this.executeRequest({
      method: 'PUT',
      url,
      body: data,
      ...options
    });
  }

  async patch(url: string, data: any, options: Partial<APIRequest> = {}): Promise<APIResponse> {
    return this.executeRequest({
      method: 'PATCH',
      url,
      body: data,
      ...options
    });
  }

  async delete(url: string, options: Partial<APIRequest> = {}): Promise<APIResponse> {
    return this.executeRequest({
      method: 'DELETE',
      url,
      ...options
    });
  }

  private async executeRequest(request: APIRequest): Promise<APIResponse> {
    const startTime = Date.now();

    try {
      // Prepare headers
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...request.headers
      };

      // Add authentication header
      if (this.authToken) {
        headers['Authorization'] = `Bearer ${this.authToken}`;
      }

      // Prepare request options
      const requestOptions: any = {
        headers,
        timeout: request.timeout || 30000
      };

      // Add query parameters
      if (request.params) {
        const url = new URL(request.url, this.baseURL);
        Object.entries(request.params).forEach(([key, value]) => {
          url.searchParams.append(key, value);
        });
        request.url = url.toString();
      }

      // Add body for non-GET requests
      if (request.body && request.method !== 'GET') {
        requestOptions.data = request.body;
      }

      // Execute request
      const response = await this.requestContext[request.method.toLowerCase()](
        request.url,
        requestOptions
      );

      const responseTime = Date.now() - startTime;

      return {
        status: response.status(),
        statusText: response.statusText(),
        headers: response.headers(),
        body: await response.json().catch(() => null),
        url: response.url(),
        responseTime
      };
    } catch (error) {
      throw new Error(`Request failed: ${(error as Error).message}`);
    }
  }

  // ==================== Validation Methods ====================

  async validateResponse(response: APIResponse, expected: {
    status: number;
    schema?: any;
    headers?: Record<string, string>;
    bodyContains?: string[];
    bodyNotContains?: string[];
  }): Promise<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  }> {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Validate status code
    if (response.status !== expected.status) {
      errors.push(`Expected status ${expected.status}, got ${response.status}`);
    }

    // Validate headers
    if (expected.headers) {
      for (const [key, value] of Object.entries(expected.headers)) {
        const actualValue = response.headers[key.toLowerCase()];
        if (actualValue !== value) {
          errors.push(`Expected header ${key}: ${value}, got ${actualValue}`);
        }
      }
    }

    // Validate response body
    if (response.body) {
      // Check for required content
      if (expected.bodyContains) {
        for (const content of expected.bodyContains) {
          if (!JSON.stringify(response.body).includes(content)) {
            errors.push(`Response body should contain: ${content}`);
          }
        }
      }

      // Check for forbidden content
      if (expected.bodyNotContains) {
        for (const content of expected.bodyNotContains) {
          if (JSON.stringify(response.body).includes(content)) {
            errors.push(`Response body should not contain: ${content}`);
          }
        }
      }

      // Validate JSON schema
      if (expected.schema) {
        const schemaValidation = this.validateJSONSchema(response.body, expected.schema);
        errors.push(...schemaValidation.errors);
        warnings.push(...schemaValidation.warnings);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  private validateJSONSchema(data: any, schema: any): {
    errors: string[];
    warnings: string[];
  } {
    const errors: string[] = [];
    const warnings: string[] = [];

    try {
      // Basic schema validation (you can use ajv or similar library)
      if (schema.type && typeof data !== schema.type) {
        errors.push(`Expected type ${schema.type}, got ${typeof data}`);
      }

      if (schema.required) {
        for (const field of schema.required) {
          if (!(field in data)) {
            errors.push(`Required field missing: ${field}`);
          }
        }
      }

      if (schema.properties) {
        for (const [field, fieldSchema] of Object.entries(schema.properties)) {
          if (data[field] !== undefined) {
            const fieldValidation = this.validateJSONSchema(data[field], fieldSchema);
            errors.push(...fieldValidation.errors);
            warnings.push(...fieldValidation.warnings);
          }
        }
      }
    } catch (error) {
      errors.push(`Schema validation error: ${(error as Error).message}`);
    }

    return { errors, warnings };
  }

  // ==================== Performance Testing Methods ====================

  async measurePerformance(request: APIRequest, iterations: number = 10): Promise<{
    averageResponseTime: number;
    minResponseTime: number;
    maxResponseTime: number;
    successRate: number;
    errors: string[];
  }> {
    const responseTimes: number[] = [];
    const errors: string[] = [];
    let successCount = 0;

    for (let i = 0; i < iterations; i++) {
      try {
        const response = await this.executeRequest(request);
        responseTimes.push(response.responseTime);
        successCount++;
      } catch (error) {
        errors.push(`Iteration ${i + 1}: ${(error as Error).message}`);
      }
    }

    const successRate = (successCount / iterations) * 100;
    const averageResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
    const minResponseTime = Math.min(...responseTimes);
    const maxResponseTime = Math.max(...responseTimes);

    return {
      averageResponseTime,
      minResponseTime,
      maxResponseTime,
      successRate,
      errors
    };
  }

  // ==================== Load Testing Methods ====================

  async loadTest(request: APIRequest, concurrency: number, duration: number): Promise<{
    totalRequests: number;
    successfulRequests: number;
    failedRequests: number;
    averageResponseTime: number;
    requestsPerSecond: number;
    errors: string[];
  }> {
    const startTime = Date.now();
    const results: Array<{ success: boolean; responseTime: number; error?: string }> = [];

    const executeRequest = async (): Promise<void> => {
      while (Date.now() - startTime < duration * 1000) {
        try {
          const response = await this.executeRequest(request);
          results.push({ success: true, responseTime: response.responseTime });
        } catch (error) {
          results.push({ success: false, responseTime: 0, error: (error as Error).message });
        }
      }
    };

    // Execute concurrent requests
    const promises = Array(concurrency).fill(null).map(executeRequest);
    await Promise.all(promises);

    const totalRequests = results.length;
    const successfulRequests = results.filter(r => r.success).length;
    const failedRequests = totalRequests - successfulRequests;
    const averageResponseTime = results
      .filter(r => r.success)
      .reduce((sum, r) => sum + r.responseTime, 0) / successfulRequests;
    const requestsPerSecond = totalRequests / (duration);

    return {
      totalRequests,
      successfulRequests,
      failedRequests,
      averageResponseTime,
      requestsPerSecond,
      errors: results.filter(r => !r.success).map(r => r.error!)
    };
  }

  // ==================== Security Testing Methods ====================

  async securityTest(endpoint: string): Promise<{
    vulnerabilities: string[];
    recommendations: string[];
  }> {
    const vulnerabilities: string[] = [];
    const recommendations: string[] = [];

    // Test for SQL Injection
    const sqlInjectionTests = [
      "' OR '1'='1",
      "'; DROP TABLE users; --",
      "' UNION SELECT * FROM users --"
    ];

    for (const payload of sqlInjectionTests) {
      try {
        const response = await this.post(endpoint, { input: payload });
        if (response.status === 500) {
          vulnerabilities.push(`Potential SQL injection vulnerability detected with payload: ${payload}`);
        }
      } catch (error) {
        // Expected for security tests
      }
    }

    // Test for XSS
    const xssTests = [
      "<script>alert('XSS')</script>",
      "javascript:alert('XSS')",
      "<img src=x onerror=alert('XSS')>"
    ];

    for (const payload of xssTests) {
      try {
        const response = await this.post(endpoint, { input: payload });
        if (response.body && JSON.stringify(response.body).includes(payload)) {
          vulnerabilities.push(`Potential XSS vulnerability detected with payload: ${payload}`);
        }
      } catch (error) {
        // Expected for security tests
      }
    }

    // Test for authentication bypass
    try {
      const response = await this.get(endpoint);
      if (response.status === 200) {
        vulnerabilities.push('Endpoint accessible without authentication');
      }
    } catch (error) {
      // Expected for security tests
    }

    // Generate recommendations
    if (vulnerabilities.length > 0) {
      recommendations.push('Implement input validation and sanitization');
      recommendations.push('Use parameterized queries to prevent SQL injection');
      recommendations.push('Implement proper authentication and authorization');
      recommendations.push('Add security headers (CORS, CSP, etc.)');
    }

    return { vulnerabilities, recommendations };
  }

  // ==================== Utility Methods ====================

  async generateAPIDocumentation(): Promise<void> {
    const endpoints = [
      { method: 'GET', path: '/api/users', description: 'Get all users' },
      { method: 'POST', path: '/api/users', description: 'Create new user' },
      { method: 'GET', path: '/api/users/{id}', description: 'Get user by ID' },
      { method: 'PUT', path: '/api/users/{id}', description: 'Update user' },
      { method: 'DELETE', path: '/api/users/{id}', description: 'Delete user' }
    ];

    const documentation = {
      title: 'API Documentation',
      version: '1.0.0',
      baseURL: this.baseURL,
      endpoints
    };

    writeFileSync(
      join('reports', 'api-documentation.json'),
      JSON.stringify(documentation, null, 2)
    );
  }

  async exportTestResults(results: any[]): Promise<void> {
    const formattedResults = results.map(result => ({
      'Test Name': result.name,
      'Endpoint': result.endpoint,
      'Method': result.method,
      'Status': result.status,
      'Response Time': result.responseTime,
      'Success': result.success,
      'Error': result.error || ''
    }));

    writeFileSync(
      join('reports', 'api-test-results.json'),
      JSON.stringify(formattedResults, null, 2)
    );
  }
}
