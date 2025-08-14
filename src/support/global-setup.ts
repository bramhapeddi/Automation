import { chromium } from '@playwright/test';
import { writeFileSync } from 'fs';
import { join } from 'path';

async function globalSetup() {
  console.log('🚀 Starting global setup...');

  // Create necessary directories
  const directories = [
    'reports',
    'reports/html',
    'reports/allure-results',
    'screenshots',
    'videos',
    'traces',
    'test-data'
  ];

  for (const dir of directories) {
    try {
      const fs = require('fs');
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    } catch (error) {
      console.warn(`Warning: Could not create directory ${dir}: ${(error as Error).message}`);
    }
  }

  // Set up environment variables
  process.env.NODE_ENV = process.env.NODE_ENV || 'test';
  process.env.BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
  process.env.API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';

  // Initialize test data
  await initializeTestData();

  // Set up authentication tokens if needed
  if (process.env.SETUP_AUTH === 'true') {
    await setupAuthentication();
  }

  // Generate initial reports structure
  generateInitialReports();

  console.log('✅ Global setup completed successfully');
}

async function initializeTestData() {
  console.log('📊 Initializing test data...');

  const testData = {
    users: [
      {
        username: 'testuser',
        password: 'TestPass123!',
        email: 'test@example.com',
        role: 'user'
      },
      {
        username: 'adminuser',
        password: 'AdminPass123!',
        email: 'admin@example.com',
        role: 'admin'
      }
    ],
    products: [
      {
        name: 'Test Product 1',
        price: 99.99,
        description: 'Test product description',
        category: 'Electronics'
      },
      {
        name: 'Test Product 2',
        price: 149.99,
        description: 'Another test product',
        category: 'Books'
      }
    ],
    orders: [
      {
        userId: 1,
        items: [
          { productId: 1, quantity: 2 },
          { productId: 2, quantity: 1 }
        ],
        total: 349.97
      }
    ]
  };

  try {
    writeFileSync(
      join('test-data', 'test-data.json'),
      JSON.stringify(testData, null, 2)
    );
    console.log('✅ Test data initialized');
  } catch (error) {
    console.warn(`Warning: Could not initialize test data: ${(error as Error).message}`);
  }
}

async function setupAuthentication() {
  console.log('🔐 Setting up authentication...');

  try {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    // Navigate to login page
    await page.goto(process.env.BASE_URL + '/login');

    // Login with test user
    await page.fill('[data-testid="username-input"]', 'testuser');
    await page.fill('[data-testid="password-input"]', 'TestPass123!');
    await page.click('[data-testid="login-button"]');

    // Wait for successful login
    await page.waitForURL('**/dashboard');

    // Get authentication token
    const token = await page.evaluate(() => {
      return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    });

    if (token) {
      // Save token for tests
      writeFileSync(
        join('test-data', 'auth-token.txt'),
        token
      );
      console.log('✅ Authentication token saved');
    }

    await browser.close();
  } catch (error) {
    console.warn(`Warning: Could not set up authentication: ${(error as Error).message}`);
  }
}

function generateInitialReports() {
  console.log('📋 Generating initial reports structure...');

  const initialReport = {
    framework: 'Playwright TypeScript Framework',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: {
      nodeEnv: process.env.NODE_ENV,
      baseUrl: process.env.BASE_URL,
      apiBaseUrl: process.env.API_BASE_URL
    },
    testSuites: [
      'UI Tests',
      'API Tests',
      'Performance Tests',
      'Database Tests',
      'Excel Tests',
      'Challenging Scenarios'
    ],
    browsers: [
      'chromium',
      'firefox',
      'webkit'
    ],
    mobileDevices: [
      'Pixel 5',
      'iPhone 12'
    ]
  };

  try {
    writeFileSync(
      join('reports', 'framework-info.json'),
      JSON.stringify(initialReport, null, 2)
    );
    console.log('✅ Initial reports structure generated');
  } catch (error) {
    console.warn(`Warning: Could not generate initial reports: ${(error as Error).message}`);
  }
}

export default globalSetup;
