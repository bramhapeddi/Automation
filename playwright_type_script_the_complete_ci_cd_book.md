# Playwright + TypeScript: The Complete CI/CD Book

> A hands‑on, end‑to‑end guide to building a robust, parallel, cross‑browser automation framework with Playwright, TypeScript, Cucumber BDD, Playwright Test, Allure Reports, and Jenkins CI/CD — using a clean Page Object Model. Includes deep dives, diagrams, flowcharts, code, and tables.

---

## 📚 Table of Contents

### Part I: TypeScript Core Fundamentals

1. [TypeScript Essentials](#1-typescript-essentials)
2. [Advanced TypeScript for Test Automation](#2-advanced-typescript-for-test-automation)

### Part II: Playwright Deep Dive

3. [Playwright Architecture & Installation](#3-playwright-architecture--installation)
4. [Configuration & Environment Setup](#4-configuration--environment-setup)
5. [Locators - Complete Mastery](#5-locators---complete-mastery)
6. [Waiting Strategies - Auto vs Explicit](#6-waiting-strategies---auto-vs-explicit)
7. [Assertions & Validation](#7-assertions--validation)
8. [Network Interception & API Testing](#8-network-interception--api-testing)
9. [Test Data Management](#9-test-data-management)

### Part III: Page Object Model & Design Patterns

10. [POM Architecture & Best Practices](#10-pom-architecture--best-practices)
11. [Advanced POM Patterns](#11-advanced-pom-patterns)
12. [Test Fixtures & Reusability](#12-test-fixtures--reusability)

### Part IV: Cucumber BDD Integration

13. [BDD Fundamentals with Cucumber](#13-bdd-fundamentals-with-cucumber)
14. [Playwright-BDD Integration](#14-playwright-bdd-integration)
15. [Advanced BDD Patterns](#15-advanced-bdd-patterns)

### Part V: Playwright Test Framework

16. [Playwright Test Deep Dive](#16-playwright-test-deep-dive)
17. [Parallel Execution & Sharding](#17-parallel-execution--sharding)
18. [Test Organization & Tagging](#18-test-organization--tagging)

### Part VI: Data Management & External Integrations

19. [Excel Data Management](#19-excel-data-management)
20. [Oracle Database Validation](#20-oracle-database-validation)
21. [API Testing Framework](#21-api-testing-framework)

### Part VII: Advanced Testing Topics

22. [Performance Testing with Playwright](#22-performance-testing-with-playwright)
23. [Visual Regression Testing](#23-visual-regression-testing)
24. [Challenging Scenarios & Advanced Patterns](#24-challenging-scenarios--advanced-patterns)

### Part VIII: Allure Reporting

25. [Allure Setup & Configuration](#25-allure-setup--configuration)
26. [Advanced Allure Features](#26-advanced-allure-features)
27. [Custom Allure Steps & Attachments](#27-custom-allure-steps--attachments)

### Part IX: CI/CD Integration

28. [Jenkins CI/CD Pipeline](#28-jenkins-cicd-pipeline)
29. [Azure DevOps Integration](#29-azure-devops-integration)
30. [Git and GitHub Workflow](#30-git-and-github-workflow)

### Part X: Mobile & Security Testing

31. [Mobile Testing Strategies](#31-mobile-testing-strategies)
32. [Security Testing Integration](#32-security-testing-integration)

### Appendices

- [Appendix A: Complete Configuration Files](#appendix-a-complete-configuration-files)
- [Appendix B: Troubleshooting Guide](#appendix-b-troubleshooting-guide)
- [Appendix C: Best Practices Checklist](#appendix-c-best-practices-checklist)
- [Appendix D: Reference Materials](#appendix-d-reference-materials)

---

## 1. TypeScript Essentials

### 1.1 Why TypeScript for Test Automation?

TypeScript provides several critical advantages for test automation:

#### Type Safety Benefits

```typescript
// ❌ JavaScript - Runtime errors
const locator = page.locator('.button');
await locator.click(); // Might fail if element doesn't exist

// ✅ TypeScript - Compile-time safety
const locator: Locator = page.getByRole('button', { name: 'Submit' });
await locator.click(); // TypeScript ensures proper Locator type
```

#### Enhanced IDE Support

- **Intellisense**: Auto-completion for Playwright APIs
- **Refactoring**: Safe renaming of methods and properties
- **Error Detection**: Catch issues before runtime

#### Interface-Driven Development

```typescript
interface TestUser {
  username: string;
  password: string;
  role: 'admin' | 'user' | 'guest';
  permissions?: string[];
}

interface PageObject {
  goto(): Promise<void>;
  waitForLoad(): Promise<void>;
}
```

### 1.2 TypeScript Setup for Test Automation

#### Initial Setup

```bash
# Create new project
mkdir playwright-typescript-framework
cd playwright-typescript-framework
npm init -y

# Install TypeScript and Playwright
npm i -D typescript ts-node @types/node @playwright/test
npx tsc --init
```

#### Enhanced `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022", "DOM"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "types": ["node", "@playwright/test"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@pages/*": ["src/pages/*"],
      "@utils/*": ["src/utils/*"],
      "@support/*": ["src/support/*"]
    }
  },
  "include": [
    "src/**/*",
    "tests/**/*",
    "features/**/*",
    "support/**/*"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "reports"
  ]
}
```

### 1.3 Advanced TypeScript Types for Testing

#### Union Types and Literal Types

```typescript
type BrowserName = 'chromium' | 'firefox' | 'webkit';
type TestEnvironment = 'dev' | 'qa' | 'staging' | 'prod';
type TestStatus = 'passed' | 'failed' | 'skipped' | 'flaky';

interface TestConfig {
  browser: BrowserName;
  environment: TestEnvironment;
  headless: boolean;
  slowMo?: number;
}
```

#### Generic Types for Reusable Components

```typescript
interface ApiResponse<T> {
  status: number;
  data: T;
  message?: string;
}

interface TestData<T> {
  input: T;
  expected: T;
  description: string;
}

// Usage
type UserData = TestData<{ username: string; password: string }>;
type ProductData = TestData<{ name: string; price: number }>;
```

#### Utility Types

```typescript
// Make all properties optional
type PartialUser = Partial<TestUser>;

// Make specific properties required
type RequiredCredentials = Required<Pick<TestUser, 'username' | 'password'>>;

// Extract return type of async function
type LoginResult = Awaited<ReturnType<typeof loginUser>>;
```

### 1.4 Enums and Constants

```typescript
enum TestPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

enum BrowserViewport {
  DESKTOP = { width: 1920, height: 1080 },
  TABLET = { width: 768, height: 1024 },
  MOBILE = { width: 375, height: 667 }
}

const TEST_TIMEOUTS = {
  SHORT: 5000,
  MEDIUM: 15000,
  LONG: 30000,
  VERY_LONG: 60000
} as const;
```

### 1.5 Functions and Error Handling

#### Typed Function Signatures

```typescript
type RetryConfig = {
  attempts: number;
  delay: number;
  backoff: 'linear' | 'exponential';
};

async function retry<T>(
  operation: () => Promise<T>,
  config: RetryConfig
): Promise<T> {
  let lastError: Error;

  for (let i = 0; i < config.attempts; i++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      if (i < config.attempts - 1) {
        await new Promise(resolve => 
          setTimeout(resolve, config.delay * Math.pow(2, i))
        );
      }
    }
  }

  throw lastError!;
}
```

#### Custom Error Classes

```typescript
class TestAutomationError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly context?: Record<string, any>
  ) {
    super(message);
    this.name = 'TestAutomationError';
  }
}

class ElementNotFoundError extends TestAutomationError {
  constructor(selector: string, page: string) {
    super(
      `Element not found: ${selector}`,
      'ELEMENT_NOT_FOUND',
      { selector, page }
    );
    this.name = 'ElementNotFoundError';
  }
}
```

### 1.6 Modules and Barrel Exports

#### Barrel File Pattern

```typescript
// src/pages/index.ts
export { LoginPage } from './LoginPage';
export { DashboardPage } from './DashboardPage';
export { UserProfilePage } from './UserProfilePage';
export { BasePage } from './BasePage';

// src/utils/index.ts
export { TestDataManager } from './TestDataManager';
export { ApiClient } from './ApiClient';
export { PerformanceMonitor } from './PerformanceMonitor';
```

#### Path Aliases Usage

```typescript
// Instead of relative imports
import { LoginPage } from '../../../pages/LoginPage';

// Use path aliases
import { LoginPage } from '@pages/LoginPage';
import { TestDataManager } from '@utils/TestDataManager';
```

### 1.7 OOP Patterns for Page Objects

#### Enhanced BasePage with Common Methods

```typescript
export abstract class BasePage {
  constructor(protected page: Page) {}

  // Common locator methods
  protected byTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  protected byRole(role: string, options?: { name?: string }): Locator {
    return this.page.getByRole(role as any, options);
  }

  protected byLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  // Common actions
  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  // Common assertions
  async assertToast(message: string): Promise<void> {
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async assertUrlContains(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ 
      path: `screenshots/${name}.png`,
      fullPage: true 
    });
  }

  async waitForElement(selector: string, timeout = 5000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }
}
```

export class PerformanceMonitor {
  constructor(private page: Page) {}

  async measureCoreWebVitals(): Promise<CoreWebVitals> {
    // Navigate to the page
    await this.page.goto(process.env.BASE_URL!);
    // Wait for page to be fully loaded
    await this.page.waitForLoadState('networkidle');

    // Measure Core Web Vitals
    const metrics = await this.page.evaluate(() => {
      return new Promise<CoreWebVitals>((resolve) => {
        // Use Performance Observer to measure Core Web Vitals
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();

          const metrics: CoreWebVitals = {
            LCP: 0,
            FID: 0,
            CLS: 0,
            TTFB: 0,
            FCP: 0
          };

          entries.forEach((entry) => {
            switch (entry.entryType) {
              case 'largest-contentful-paint':
                metrics.LCP = entry.startTime;
                break;
              case 'first-input':
                metrics.FID = entry.processingStart - entry.startTime;
                break;
              case 'layout-shift':
                metrics.CLS += (entry as any).value;
                break;
              case 'navigation':
                metrics.TTFB = (entry as any).responseStart - (entry as any).requestStart;
                break;
              case 'paint':
                if (entry.name === 'first-contentful-paint') {
                  metrics.FCP = entry.startTime;
                }
                break;
            }
          });

          resolve(metrics);
        });

        observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift', 'navigation', 'paint'] });

        // Stop observing after 5 seconds
        setTimeout(() => {
          observer.disconnect();
        }, 5000);
      });
    });

    return metrics;

  }

  async assertCoreWebVitals(thresholds: Partial<CoreWebVitals>): Promise<void> {
    const metrics = await this.measureCoreWebVitals();
    if (thresholds.LCP) {
      expect(metrics.LCP).toBeLessThan(thresholds.LCP);
    }

    if (thresholds.FID) {
      expect(metrics.FID).toBeLessThan(thresholds.FID);
    }

    if (thresholds.CLS) {
      expect(metrics.CLS).toBeLessThan(thresholds.CLS);
    }

    if (thresholds.TTFB) {
      expect(metrics.TTFB).toBeLessThan(thresholds.TTFB);
    }

    if (thresholds.FCP) {
      expect(metrics.FCP).toBeLessThan(thresholds.FCP);
    }

  }

  async measurePageLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.page.goto(process.env.BASE_URL!);
    await this.page.waitForLoadState('networkidle');

    const endTime = Date.now();
    return endTime - startTime;

  }

  async measureResourceLoadTimes(): Promise<Record<string, number>> {
    const resourceTimings: Record<string, number> = {};
    await this.page.route('**/*', async (route) => {
      const request = route.request();
      const startTime = Date.now();

      await route.continue();

      const response = await request.response();
      if (response) {
        const endTime = Date.now();
        resourceTimings[request.url()] = endTime - startTime;
      }
    });

    await this.page.goto(process.env.BASE_URL!);
    await this.page.waitForLoadState('networkidle');

    return resourceTimings;

  }
}

```

### 25.3 Lighthouse Performance Testing

#### Lighthouse Integration
```typescript
// src/utils/performance/LighthousePerformance.ts
import { chromium, Browser, Page } from '@playwright/test';
import lighthouse from 'lighthouse';
import { writeFileSync } from 'fs';
import { join } from 'path';

export interface LighthouseResult {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  firstInputDelay: number;
  cumulativeLayoutShift: number;
}

export class LighthousePerformance {
  private browser: Browser | null = null;
  private page: Page | null = null;

  async setup(): Promise<void> {
    this.browser = await chromium.launch({
      args: ['--remote-debugging-port=9222']
    });

    this.page = await this.browser.newPage();
  }

  async teardown(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
    }
  }

  async runLighthouse(url: string, options: any = {}): Promise<LighthouseResult> {
    if (!this.browser) {
      throw new Error('Browser not initialized. Call setup() first.');
    }

    const defaultOptions = {
      port: 9222,
      output: 'json',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      ...options
    };

    const result = await lighthouse(url, defaultOptions);
    const lhr = result.lhr;

    return {
      performance: lhr.categories.performance.score * 100,
      accessibility: lhr.categories.accessibility.score * 100,
      bestPractices: lhr.categories['best-practices'].score * 100,
      seo: lhr.categories.seo.score * 100,
      firstContentfulPaint: lhr.audits['first-contentful-paint'].numericValue,
      largestContentfulPaint: lhr.audits['largest-contentful-paint'].numericValue,
      firstInputDelay: lhr.audits['max-potential-fid'].numericValue,
      cumulativeLayoutShift: lhr.audits['cumulative-layout-shift'].numericValue
    };
  }

  async assertLighthouseScores(url: string, thresholds: Partial<LighthouseResult>): Promise<void> {
    const results = await this.runLighthouse(url);

    if (thresholds.performance) {
      expect(results.performance).toBeGreaterThanOrEqual(thresholds.performance);
    }

    if (thresholds.accessibility) {
      expect(results.accessibility).toBeGreaterThanOrEqual(thresholds.accessibility);
    }

    if (thresholds.bestPractices) {
      expect(results.bestPractices).toBeGreaterThanOrEqual(thresholds.bestPractices);
    }

    if (thresholds.seo) {
      expect(results.seo).toBeGreaterThanOrEqual(thresholds.seo);
    }
  }

  async generateLighthouseReport(url: string, outputPath: string): Promise<void> {
    const result = await this.runLighthouse(url, {
      output: 'html',
      outputPath: join(outputPath, 'lighthouse-report.html')
    });

    // Save detailed results
    writeFileSync(
      join(outputPath, 'lighthouse-results.json'),
      JSON.stringify(result, null, 2)
    );
  }
}
```

### 25.4 Performance Test Implementation

#### Complete Performance Test Suite

```typescript
// tests/performance/performance.spec.ts
import { test, expect } from '@playwright/test';
import { PerformanceMonitor } from '@utils/performance/CoreWebVitals';
import { LighthousePerformance } from '@utils/performance/LighthousePerformance';

test.describe('Performance Testing', () => {
  let performanceMonitor: PerformanceMonitor;
  let lighthousePerformance: LighthousePerformance;

  test.beforeEach(async ({ page }) => {
    performanceMonitor = new PerformanceMonitor(page);
    lighthousePerformance = new LighthousePerformance();
    await lighthousePerformance.setup();
  });

  test.afterEach(async () => {
    await lighthousePerformance.teardown();
  });

  test.describe('Core Web Vitals', () => {
    test('should meet Core Web Vitals thresholds', async ({ page }) => {
      const thresholds = {
        LCP: 2500, // 2.5 seconds
        FID: 100,  // 100 milliseconds
        CLS: 0.1,  // 0.1
        TTFB: 600, // 600 milliseconds
        FCP: 1800  // 1.8 seconds
      };

      await performanceMonitor.assertCoreWebVitals(thresholds);
    });

    test('should load page within acceptable time', async ({ page }) => {
      const loadTime = await performanceMonitor.measurePageLoadTime();

      expect(loadTime).toBeLessThan(3000); // 3 seconds
    });

    test('should load critical resources quickly', async ({ page }) => {
      const resourceTimings = await performanceMonitor.measureResourceLoadTimes();

      // Check critical resources
      const criticalResources = [
        'main.css',
        'app.js',
        'api/initial-data'
      ];

      for (const resource of criticalResources) {
        const timing = Object.entries(resourceTimings)
          .find(([url]) => url.includes(resource));

        if (timing) {
          expect(timing[1]).toBeLessThan(1000); // 1 second
        }
      }
    });
  });

  test.describe('Lighthouse Performance', () => {
    test('should achieve high Lighthouse scores', async () => {
      const thresholds = {
        performance: 90,
        accessibility: 95,
        bestPractices: 90,
        seo: 90
      };

      await lighthousePerformance.assertLighthouseScores(
        process.env.BASE_URL!,
        thresholds
      );
    });

    test('should generate Lighthouse report', async () => {
      await lighthousePerformance.generateLighthouseReport(
        process.env.BASE_URL!,
        'reports/lighthouse'
      );
    });
  });

  test.describe('API Performance', () => {
    test('should respond to API calls quickly', async ({ request }) => {
      const startTime = Date.now();

      const response = await request.get('/api/users');

      const endTime = Date.now();
      const responseTime = endTime - startTime;

      expect(response).toBeOK();
      expect(responseTime).toBeLessThan(500); // 500ms
    });

    test('should handle concurrent API requests', async ({ request }) => {
      const concurrentRequests = 10;
      const promises = [];

      for (let i = 0; i < concurrentRequests; i++) {
        promises.push(request.get('/api/users'));
      }

      const startTime = Date.now();
      const responses = await Promise.all(promises);
      const endTime = Date.now();

      const totalTime = endTime - startTime;

      // All requests should succeed
      responses.forEach(response => {
        expect(response).toBeOK();
      });

      // Average response time should be reasonable
      const averageTime = totalTime / concurrentRequests;
      expect(averageTime).toBeLessThan(1000); // 1 second average
    });
  });

  test.describe('Database Performance', () => {
    test('should complete database operations quickly', async ({ request }) => {
      // Test database write performance
      const startTime = Date.now();

      const response = await request.post('/api/users', {
        data: {
          name: 'Test User',
          email: 'test@example.com'
        }
      });

      const endTime = Date.now();
      const operationTime = endTime - startTime;

      expect(response).toBeOK();
      expect(operationTime).toBeLessThan(200); // 200ms for DB write
    });

    test('should handle large dataset queries', async ({ request }) => {
      const startTime = Date.now();

      const response = await request.get('/api/users?limit=1000');

      const endTime = Date.now();
      const queryTime = endTime - startTime;

      expect(response).toBeOK();
      expect(queryTime).toBeLessThan(1000); // 1 second for large query

      const data = await response.json();
      expect(data.users).toHaveLength(1000);
    });
  });

  test.describe('Memory Usage', () => {
    test('should not have memory leaks', async ({ page }) => {
      const initialMemory = await page.evaluate(() => {
        return performance.memory?.usedJSHeapSize || 0;
      });

      // Perform actions that might cause memory leaks
      for (let i = 0; i < 10; i++) {
        await page.goto(process.env.BASE_URL!);
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => {
          // Simulate user interactions
          document.querySelectorAll('button').forEach(btn => btn.click());
        });
      }

      const finalMemory = await page.evaluate(() => {
        return performance.memory?.usedJSHeapSize || 0;
      });

      const memoryIncrease = finalMemory - initialMemory;
      const memoryIncreaseMB = memoryIncrease / (1024 * 1024);

      // Memory increase should be less than 50MB
      expect(memoryIncreaseMB).toBeLessThan(50);
    });
  });

  test.describe('Network Performance', () => {
    test('should optimize network requests', async ({ page }) => {
      const requests: string[] = [];

      page.on('request', (request) => {
        requests.push(request.url());
      });

      await page.goto(process.env.BASE_URL!);
      await page.waitForLoadState('networkidle');

      // Check for duplicate requests
      const uniqueRequests = new Set(requests);
      expect(requests.length).toBe(uniqueRequests.size);

      // Check for unnecessary requests
      const unnecessaryRequests = requests.filter(url => 
        url.includes('analytics') || 
        url.includes('tracking') ||
        url.includes('advertisement')
      );

      expect(unnecessaryRequests.length).toBeLessThan(5);
    });

    test('should use efficient caching', async ({ page }) => {
      const cacheHeaders: string[] = [];

      page.on('response', (response) => {
        const cacheControl = response.headers()['cache-control'];
        if (cacheControl) {
          cacheHeaders.push(cacheControl);
        }
      });

      await page.goto(process.env.BASE_URL!);
      await page.waitForLoadState('networkidle');

      // Check for proper caching headers
      const staticAssets = cacheHeaders.filter(header => 
        header.includes('max-age') || 
        header.includes('public')
      );

      expect(staticAssets.length).toBeGreaterThan(0);
    });
  });
});
```

### 25.5 Performance Monitoring Dashboard

#### Performance Metrics Collection

```typescript
// src/utils/performance/PerformanceMetrics.ts
export interface PerformanceMetrics {
  timestamp: number;
  url: string;
  loadTime: number;
  coreWebVitals: CoreWebVitals;
  lighthouseScores: Partial<LighthouseResult>;
  resourceCount: number;
  totalSize: number;
  errors: string[];
}

export class PerformanceMetricsCollector {
  private metrics: PerformanceMetrics[] = [];

  async collectMetrics(page: Page, url: string): Promise<PerformanceMetrics> {
    const performanceMonitor = new PerformanceMonitor(page);
    const lighthousePerformance = new LighthousePerformance();

    await lighthousePerformance.setup();

    try {
      const startTime = Date.now();

      // Navigate to page
      await page.goto(url);
      await page.waitForLoadState('networkidle');

      const loadTime = Date.now() - startTime;

      // Collect Core Web Vitals
      const coreWebVitals = await performanceMonitor.measureCoreWebVitals();

      // Collect Lighthouse scores
      const lighthouseScores = await lighthousePerformance.runLighthouse(url);

      // Collect resource information
      const resourceInfo = await page.evaluate(() => {
        const resources = performance.getEntriesByType('resource');
        const totalSize = resources.reduce((sum, resource) => {
          return sum + (resource.transferSize || 0);
        }, 0);

        return {
          count: resources.length,
          totalSize
        };
      });

      // Collect errors
      const errors = await page.evaluate(() => {
        return window.performance.getEntriesByType('resource')
          .filter((entry: any) => entry.initiatorType === 'xmlhttprequest' && entry.responseStatus >= 400)
          .map((entry: any) => entry.name);
      });

      const metrics: PerformanceMetrics = {
        timestamp: Date.now(),
        url,
        loadTime,
        coreWebVitals,
        lighthouseScores,
        resourceCount: resourceInfo.count,
        totalSize: resourceInfo.totalSize,
        errors
      };

      this.metrics.push(metrics);
      return metrics;

    } finally {
      await lighthousePerformance.teardown();
    }
  }

  generateReport(): string {
    const report = {
      summary: {
        totalTests: this.metrics.length,
        averageLoadTime: this.metrics.reduce((sum, m) => sum + m.loadTime, 0) / this.metrics.length,
        averageLCP: this.metrics.reduce((sum, m) => sum + m.coreWebVitals.LCP, 0) / this.metrics.length,
        totalErrors: this.metrics.reduce((sum, m) => sum + m.errors.length, 0)
      },
      details: this.metrics
    };

    return JSON.stringify(report, null, 2);
  }

  exportToCSV(): string {
    const headers = [
      'Timestamp',
      'URL',
      'Load Time (ms)',
      'LCP (ms)',
      'FID (ms)',
      'CLS',
      'Lighthouse Performance',
      'Resource Count',
      'Total Size (bytes)',
      'Errors'
    ];

    const rows = this.metrics.map(metric => [
      new Date(metric.timestamp).toISOString(),
      metric.url,
      metric.loadTime,
      metric.coreWebVitals.LCP,
      metric.coreWebVitals.FID,
      metric.coreWebVitals.CLS,
      metric.lighthouseScores.performance,
      metric.resourceCount,
      metric.totalSize,
      metric.errors.join('; ')
    ]);

    return [headers, ...rows]
      .map(row => row.join(','))
      .join('\n');
  }
}
```

### 25.6 Performance Test Configuration

#### Performance Test Configuration

```typescript
// playwright.config.performance.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/performance',
  timeout: 60_000, // Longer timeout for performance tests
  expect: { timeout: 10_000 },

  // Performance-specific settings
  use: {
    // Disable video and screenshots for performance tests
    video: 'off',
    screenshot: 'off',

    // Use headless mode for performance
    headless: true,

    // Optimize for performance testing
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,

    // Disable unnecessary features
    javaScriptEnabled: true,
    bypassCSP: true
  },

  // Performance test projects
  projects: [
    {
      name: 'performance-chromium',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /.*\.performance\.spec\.ts/
    },
    {
      name: 'performance-firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: /.*\.performance\.spec\.ts/
    }
  ],

  // Performance-specific reporter
  reporter: [
    ['list'],
    ['json', { outputFile: 'reports/performance-results.json' }],
    ['html', { outputFolder: 'reports/performance-html' }]
  ],

  // Performance thresholds
  globalSetup: require.resolve('./src/support/performance-setup.ts'),
  globalTeardown: require.resolve('./src/support/performance-teardown.ts')
});
```

---

## 26. Visual Regression Testing

### 26.1 Visual Testing Overview

---

## 27. Excel Data Management

### 27.1 Excel Reading and Writing Overview

#### Excel Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Excel Data Management Flow                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Excel Files   │    │   Data Parser   │    │   Test Data     │        │
│  │                 │    │                 │    │                 │        │
│  │ • .xlsx files   │    │ • Read sheets   │    │ • Structured    │        │
│  │ • .xls files    │    │ • Parse cells   │    │ • Validated     │        │
│  │ • .csv files    │    │ • Extract data  │    │ • Type-safe     │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Test Execution Pipeline                          │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Data Input  │  │ Test Logic  │  │ Validation  │  │ Results │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Output Generation                                │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Test Results│  │ Performance │  │ Screenshots │  │ Reports │  │    │
│  │  │             │  │ Metrics     │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 27.2 Excel Utilities Implementation

#### Excel Reading and Writing Utilities

```typescript
// src/utils/excel/ExcelManager.ts
import * as XLSX from 'xlsx';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

export interface ExcelRow {
  [key: string]: string | number | boolean | Date;
}

export interface ExcelSheet {
  name: string;
  data: ExcelRow[];
}

export interface ExcelConfig {
  filePath: string;
  sheetName?: string;
  headerRow?: number;
  dataRow?: number;
}

export class ExcelManager {
  private workbook: XLSX.WorkBook | null = null;
  private filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  // ==================== Reading Methods ====================

  async readExcelFile(config: ExcelConfig): Promise<ExcelRow[]> {
    try {
      if (!existsSync(config.filePath)) {
        throw new Error(`Excel file not found: ${config.filePath}`);
      }

      const buffer = readFileSync(config.filePath);
      this.workbook = XLSX.read(buffer, { type: 'buffer' });

      const sheetName = config.sheetName || this.workbook.SheetNames[0];
      const worksheet = this.workbook.Sheets[sheetName];

      if (!worksheet) {
        throw new Error(`Sheet '${sheetName}' not found in workbook`);
      }

      // Convert to JSON with options
      const jsonData = XLSX.utils.sheet_to_json(worksheet, {
        header: config.headerRow || 1,
        range: config.dataRow || 2,
        raw: false,
        dateNF: 'yyyy-mm-dd'
      });

      return this.validateAndTransformData(jsonData as ExcelRow[]);
    } catch (error) {
      throw new Error(`Failed to read Excel file: ${error.message}`);
    }
  }

  async readMultipleSheets(filePath: string): Promise<ExcelSheet[]> {
    try {
      if (!existsSync(filePath)) {
        throw new Error(`Excel file not found: ${filePath}`);
      }

      const buffer = readFileSync(filePath);
      this.workbook = XLSX.read(buffer, { type: 'buffer' });

      const sheets: ExcelSheet[] = [];

      for (const sheetName of this.workbook.SheetNames) {
        const worksheet = this.workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          raw: false,
          dateNF: 'yyyy-mm-dd'
        });

        sheets.push({
          name: sheetName,
          data: this.validateAndTransformData(jsonData as ExcelRow[])
        });
      }

      return sheets;
    } catch (error) {
      throw new Error(`Failed to read multiple sheets: ${error.message}`);
    }
  }

  async readSpecificColumns(filePath: string, columns: string[]): Promise<ExcelRow[]> {
    try {
      const allData = await this.readExcelFile({ filePath });

      return allData.map(row => {
        const filteredRow: ExcelRow = {};
        columns.forEach(column => {
          if (row[column] !== undefined) {
            filteredRow[column] = row[column];
          }
        });
        return filteredRow;
      });
    } catch (error) {
      throw new Error(`Failed to read specific columns: ${error.message}`);
    }
  }

  // ==================== Writing Methods ====================

  async writeExcelFile(data: ExcelRow[], config: {
    filePath: string;
    sheetName?: string;
    headers?: string[];
  }): Promise<void> {
    try {
      const worksheet = XLSX.utils.json_to_sheet(data, {
        header: config.headers
      });

      const workbook = XLSX.utils.book_new();
      const sheetName = config.sheetName || 'Sheet1';

      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

      XLSX.writeFile(workbook, config.filePath);
    } catch (error) {
      throw new Error(`Failed to write Excel file: ${error.message}`);
    }
  }

  async appendToExcelFile(data: ExcelRow[], config: {
    filePath: string;
    sheetName?: string;
  }): Promise<void> {
    try {
      // Read existing data
      const existingData = await this.readExcelFile({
        filePath: config.filePath,
        sheetName: config.sheetName
      });

      // Append new data
      const combinedData = [...existingData, ...data];

      // Write back to file
      await this.writeExcelFile(combinedData, config);
    } catch (error) {
      throw new Error(`Failed to append to Excel file: ${error.message}`);
    }
  }

  async updateExcelCell(config: {
    filePath: string;
    sheetName?: string;
    row: number;
    column: string;
    value: string | number | boolean | Date;
  }): Promise<void> {
    try {
      const buffer = readFileSync(config.filePath);
      const workbook = XLSX.read(buffer, { type: 'buffer' });

      const sheetName = config.sheetName || workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Convert column letter to number
      const columnIndex = this.columnToNumber(config.column);

      // Update cell (XLSX uses 0-based indexing)
      const cellAddress = XLSX.utils.encode_cell({
        r: config.row - 1,
        c: columnIndex - 1
      });

      worksheet[cellAddress] = { v: config.value };

      XLSX.writeFile(workbook, config.filePath);
    } catch (error) {
      throw new Error(`Failed to update Excel cell: ${error.message}`);
    }
  }

  // ==================== Data Validation Methods ====================

  private validateAndTransformData(data: ExcelRow[]): ExcelRow[] {
    return data.map(row => {
      const validatedRow: ExcelRow = {};

      for (const [key, value] of Object.entries(row)) {
        // Handle different data types
        if (typeof value === 'string') {
          // Try to parse dates
          if (this.isDateString(value)) {
            validatedRow[key] = new Date(value);
          } else if (this.isBooleanString(value)) {
            validatedRow[key] = value.toLowerCase() === 'true';
          } else if (this.isNumberString(value)) {
            validatedRow[key] = parseFloat(value);
          } else {
            validatedRow[key] = value.trim();
          }
        } else {
          validatedRow[key] = value;
        }
      }

      return validatedRow;
    });
  }

  private isDateString(value: string): boolean {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$|^\d{2}\/\d{2}\/\d{4}$/;
    return dateRegex.test(value) && !isNaN(Date.parse(value));
  }

  private isBooleanString(value: string): boolean {
    return ['true', 'false', 'yes', 'no', '1', '0'].includes(value.toLowerCase());
  }

  private isNumberString(value: string): boolean {
    return !isNaN(parseFloat(value)) && isFinite(parseFloat(value));
  }

  private columnToNumber(column: string): number {
    let result = 0;
    for (let i = 0; i < column.length; i++) {
      result *= 26;
      result += column.charCodeAt(i) - 'A'.charCodeAt(0) + 1;
    }
    return result;
  }

  // ==================== Utility Methods ====================

  async getSheetNames(filePath: string): Promise<string[]> {
    try {
      const buffer = readFileSync(filePath);
      const workbook = XLSX.read(buffer, { type: 'buffer' });
      return workbook.SheetNames;
    } catch (error) {
      throw new Error(`Failed to get sheet names: ${error.message}`);
    }
  }

  async getRowCount(filePath: string, sheetName?: string): Promise<number> {
    try {
      const data = await this.readExcelFile({ filePath, sheetName });
      return data.length;
    } catch (error) {
      throw new Error(`Failed to get row count: ${error.message}`);
    }
  }

  async getColumnCount(filePath: string, sheetName?: string): Promise<number> {
    try {
      const data = await this.readExcelFile({ filePath, sheetName });
      if (data.length === 0) return 0;
      return Object.keys(data[0]).length;
    } catch (error) {
      throw new Error(`Failed to get column count: ${error.message}`);
    }
  }

  async exportTestResults(results: any[], config: {
    filePath: string;
    sheetName?: string;
  }): Promise<void> {
    const formattedResults = results.map(result => ({
      'Test Name': result.name,
      'Status': result.status,
      'Duration': result.duration,
      'Error Message': result.error || '',
      'Timestamp': new Date().toISOString(),
      'Browser': result.browser || '',
      'Platform': result.platform || ''
    }));

    await this.writeExcelFile(formattedResults, {
      filePath: config.filePath,
      sheetName: config.sheetName || 'Test Results',
      headers: ['Test Name', 'Status', 'Duration', 'Error Message', 'Timestamp', 'Browser', 'Platform']
    });
  }
}
```

### 27.3 Excel Test Data Management

#### Test Data Configuration

```typescript
// src/utils/excel/TestDataManager.ts
import { ExcelManager, ExcelRow } from './ExcelManager';

export interface TestDataConfig {
  dataFilePath: string;
  testDataSheet: string;
  expectedResultsSheet?: string;
  testCasesSheet?: string;
}

export interface TestCase {
  id: string;
  name: string;
  description: string;
  data: ExcelRow;
  expectedResult: ExcelRow;
  priority: 'high' | 'medium' | 'low';
  tags: string[];
}

export class TestDataManager {
  private excelManager: ExcelManager;
  private config: TestDataConfig;

  constructor(config: TestDataConfig) {
    this.config = config;
    this.excelManager = new ExcelManager(config.dataFilePath);
  }

  // ==================== Test Data Reading ====================

  async getTestData(): Promise<ExcelRow[]> {
    try {
      return await this.excelManager.readExcelFile({
        filePath: this.config.dataFilePath,
        sheetName: this.config.testDataSheet
      });
    } catch (error) {
      throw new Error(`Failed to get test data: ${error.message}`);
    }
  }

  async getTestCases(): Promise<TestCase[]> {
    try {
      const testCasesData = await this.excelManager.readExcelFile({
        filePath: this.config.dataFilePath,
        sheetName: this.config.testCasesSheet || 'TestCases'
      });

      return testCasesData.map(row => ({
        id: row['ID'] as string,
        name: row['Name'] as string,
        description: row['Description'] as string,
        data: this.parseTestData(row['TestData'] as string),
        expectedResult: this.parseTestData(row['ExpectedResult'] as string),
        priority: (row['Priority'] as string).toLowerCase() as 'high' | 'medium' | 'low',
        tags: (row['Tags'] as string).split(',').map(tag => tag.trim())
      }));
    } catch (error) {
      throw new Error(`Failed to get test cases: ${error.message}`);
    }
  }

  async getExpectedResults(): Promise<ExcelRow[]> {
    try {
      if (!this.config.expectedResultsSheet) {
        throw new Error('Expected results sheet not configured');
      }

      return await this.excelManager.readExcelFile({
        filePath: this.config.dataFilePath,
        sheetName: this.config.expectedResultsSheet
      });
    } catch (error) {
      throw new Error(`Failed to get expected results: ${error.message}`);
    }
  }

  // ==================== Data Filtering ====================

  async getTestDataByTag(tag: string): Promise<ExcelRow[]> {
    const testCases = await this.getTestCases();
    const filteredCases = testCases.filter(testCase => 
      testCase.tags.includes(tag)
    );

    return filteredCases.map(testCase => testCase.data);
  }

  async getTestDataByPriority(priority: 'high' | 'medium' | 'low'): Promise<ExcelRow[]> {
    const testCases = await this.getTestCases();
    const filteredCases = testCases.filter(testCase => 
      testCase.priority === priority
    );

    return filteredCases.map(testCase => testCase.data);
  }

  async getRandomTestData(count: number = 1): Promise<ExcelRow[]> {
    const allData = await this.getTestData();
    const shuffled = allData.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  // ==================== Data Validation ====================

  async validateTestData(): Promise<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  }> {
    const errors: string[] = [];
    const warnings: string[] = [];

    try {
      const testData = await this.getTestData();

      // Validate required fields
      const requiredFields = ['username', 'password', 'email'];

      testData.forEach((row, index) => {
        requiredFields.forEach(field => {
          if (!row[field]) {
            errors.push(`Row ${index + 1}: Missing required field '${field}'`);
          }
        });

        // Validate email format
        if (row.email && !this.isValidEmail(row.email as string)) {
          errors.push(`Row ${index + 1}: Invalid email format '${row.email}'`);
        }

        // Check for duplicate usernames
        const duplicateUsernames = testData.filter(r => r.username === row.username);
        if (duplicateUsernames.length > 1) {
          warnings.push(`Duplicate username found: '${row.username}'`);
        }
      });

      return {
        valid: errors.length === 0,
        errors,
        warnings
      };
    } catch (error) {
      errors.push(`Failed to validate test data: ${error.message}`);
      return { valid: false, errors, warnings: [] };
    }
  }

  // ==================== Data Generation ====================

  async generateTestData(template: ExcelRow, count: number): Promise<ExcelRow[]> {
    const generatedData: ExcelRow[] = [];

    for (let i = 0; i < count; i++) {
      const newRow: ExcelRow = {};

      for (const [key, value] of Object.entries(template)) {
        if (typeof value === 'string') {
          if (value.includes('{{random}}')) {
            newRow[key] = this.generateRandomValue(key);
          } else if (value.includes('{{index}}')) {
            newRow[key] = value.replace('{{index}}', (i + 1).toString());
          } else {
            newRow[key] = value;
          }
        } else {
          newRow[key] = value;
        }
      }

      generatedData.push(newRow);
    }

    return generatedData;
  }

  private generateRandomValue(fieldName: string): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);

    switch (fieldName.toLowerCase()) {
      case 'username':
        return `user_${timestamp}_${random}`;
      case 'email':
        return `test_${timestamp}_${random}@example.com`;
      case 'password':
        return `Pass${random}123!`;
      case 'firstname':
        return `John${random}`;
      case 'lastname':
        return `Doe${random}`;
      default:
        return `value_${timestamp}_${random}`;
    }
  }

  // ==================== Utility Methods ====================

  private parseTestData(dataString: string): ExcelRow {
    try {
      return JSON.parse(dataString);
    } catch {
      // If not JSON, treat as key-value pairs
      const data: ExcelRow = {};
      const pairs = dataString.split(',').map(pair => pair.trim());

      pairs.forEach(pair => {
        const [key, value] = pair.split('=').map(s => s.trim());
        if (key && value) {
          data[key] = value;
        }
      });

      return data;
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // ==================== Report Generation ====================

  async generateTestDataReport(): Promise<void> {
    try {
      const testData = await this.getTestData();
      const testCases = await this.getTestCases();
      const validation = await this.validateTestData();

      const reportData = [
        {
          'Metric': 'Total Test Data Records',
          'Value': testData.length,
          'Status': 'Info'
        },
        {
          'Metric': 'Total Test Cases',
          'Value': testCases.length,
          'Status': 'Info'
        },
        {
          'Metric': 'Data Validation Status',
          'Value': validation.valid ? 'Pass' : 'Fail',
          'Status': validation.valid ? 'Pass' : 'Fail'
        },
        {
          'Metric': 'Validation Errors',
          'Value': validation.errors.length,
          'Status': validation.errors.length > 0 ? 'Fail' : 'Pass'
        },
        {
          'Metric': 'Validation Warnings',
          'Value': validation.warnings.length,
          'Status': validation.warnings.length > 0 ? 'Warning' : 'Pass'
        }
      ];

      await this.excelManager.writeExcelFile(reportData, {
        filePath: 'reports/test-data-report.xlsx',
        sheetName: 'Test Data Report',
        headers: ['Metric', 'Value', 'Status']
      });
    } catch (error) {
      throw new Error(`Failed to generate test data report: ${error.message}`);
    }
  }
}
```

### 27.4 Excel Integration in Tests

#### Excel-Based Test Implementation

```typescript
// tests/excel/excel-data-driven.spec.ts
import { test, expect } from '@playwright/test';
import { TestDataManager } from '@utils/excel/TestDataManager';
import { ExcelManager } from '@utils/excel/ExcelManager';

test.describe('Excel Data-Driven Tests', () => {
  let testDataManager: TestDataManager;
  let excelManager: ExcelManager;

  test.beforeAll(async () => {
    testDataManager = new TestDataManager({
      dataFilePath: 'test-data/test-data.xlsx',
      testDataSheet: 'TestData',
      expectedResultsSheet: 'ExpectedResults',
      testCasesSheet: 'TestCases'
    });

    excelManager = new ExcelManager('test-data/test-data.xlsx');
  });

  test.describe('User Registration Tests', () => {
    test('should register users with data from Excel', async ({ page }) => {
      // Get test data from Excel
      const testData = await testDataManager.getTestData();

      for (const userData of testData) {
        await test.step(`Register user: ${userData.username}`, async () => {
          // Navigate to registration page
          await page.goto('/register');

          // Fill registration form with Excel data
          await page.fill('[data-testid="username"]', userData.username as string);
          await page.fill('[data-testid="email"]', userData.email as string);
          await page.fill('[data-testid="password"]', userData.password as string);
          await page.fill('[data-testid="confirm-password"]', userData.password as string);

          // Submit form
          await page.click('[data-testid="register-button"]');

          // Verify registration success
          await expect(page.getByText('Registration successful')).toBeVisible();

          // Verify user is logged in
          await expect(page.getByText(`Welcome ${userData.username}`)).toBeVisible();
        });
      }
    });

    test('should handle invalid registration data from Excel', async ({ page }) => {
      // Get test cases with expected results
      const testCases = await testDataManager.getTestCases();
      const invalidCases = testCases.filter(testCase => 
        testCase.tags.includes('invalid')
      );

      for (const testCase of invalidCases) {
        await test.step(`Test invalid registration: ${testCase.name}`, async () => {
          await page.goto('/register');

          // Fill form with test data
          const data = testCase.data;
          await page.fill('[data-testid="username"]', data.username as string);
          await page.fill('[data-testid="email"]', data.email as string);
          await page.fill('[data-testid="password"]', data.password as string);

          await page.click('[data-testid="register-button"]');

          // Verify expected error message
          const expectedError = testCase.expectedResult.errorMessage as string;
          await expect(page.getByText(expectedError)).toBeVisible();
        });
      }
    });
  });

  test.describe('Login Tests with Excel Data', () => {
    test('should login with valid credentials from Excel', async ({ page }) => {
      const validUsers = await testDataManager.getTestDataByTag('valid-login');

      for (const userData of validUsers) {
        await test.step(`Login with user: ${userData.username}`, async () => {
          await page.goto('/login');

          await page.fill('[data-testid="email"]', userData.email as string);
          await page.fill('[data-testid="password"]', userData.password as string);
          await page.click('[data-testid="login-button"]');

          // Verify successful login
          await expect(page.getByText('Login successful')).toBeVisible();
          await expect(page.getByText(`Welcome ${userData.username}`)).toBeVisible();
        });
      }
    });
  });

  test.describe('Product Search Tests', () => {
    test('should search products with data from Excel', async ({ page }) => {
      const searchData = await testDataManager.getTestDataByTag('product-search');

      for (const searchTerm of searchData) {
        await test.step(`Search for: ${searchTerm.searchQuery}`, async () => {
          await page.goto('/products');

          await page.fill('[data-testid="search-input"]', searchTerm.searchQuery as string);
          await page.click('[data-testid="search-button"]');

          // Verify search results
          const expectedCount = searchTerm.expectedResults as number;
          const resultItems = page.locator('[data-testid="product-item"]');
          await expect(resultItems).toHaveCount(expectedCount);

          // Verify search term appears in results
          if (searchTerm.verifyInResults) {
            await expect(page.getByText(searchTerm.searchQuery as string)).toBeVisible();
          }
        });
      }
    });
  });

  test.describe('Excel Report Generation', () => {
    test('should generate test results report in Excel', async ({ page }) => {
      const testResults = [
        {
          name: 'User Registration Test',
          status: 'PASS',
          duration: 1500,
          error: '',
          browser: 'chromium',
          platform: 'linux'
        },
        {
          name: 'Login Test',
          status: 'PASS',
          duration: 800,
          error: '',
          browser: 'firefox',
          platform: 'windows'
        },
        {
          name: 'Product Search Test',
          status: 'FAIL',
          duration: 2000,
          error: 'Element not found',
          browser: 'webkit',
          platform: 'macos'
        }
      ];

      // Export results to Excel
      await excelManager.exportTestResults(testResults, {
        filePath: 'reports/test-results.xlsx',
        sheetName: 'Test Results'
      });

      // Verify Excel file was created
      const fs = require('fs');
      expect(fs.existsSync('reports/test-results.xlsx')).toBeTruthy();
    });

    test('should validate test data before execution', async () => {
      const validation = await testDataManager.validateTestData();

      expect(validation.valid).toBeTruthy();
      expect(validation.errors).toHaveLength(0);

      if (validation.warnings.length > 0) {
        console.log('Test data warnings:', validation.warnings);
      }
    });
  });
});
```

### 27.5 Excel Configuration

#### Excel Test Configuration

```typescript
// playwright.config.excel.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/excel',
  timeout: 30_000,
  expect: { timeout: 5_000 },

  // Excel-specific settings
  use: {
    // Enable video for data-driven tests
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',

    // Use consistent viewport
    viewport: { width: 1920, height: 1080 },

    // Enable tracing for debugging
    trace: 'on-first-retry'
  },

  // Excel test projects
  projects: [
    {
      name: 'excel-chromium',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /.*\.excel\.spec\.ts/
    },
    {
      name: 'excel-firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: /.*\.excel\.spec\.ts/
    }
  ],

  // Excel-specific reporter
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/excel-html' }],
    ['json', { outputFile: 'reports/excel-results.json' }]
  ],

  // Excel test setup
  globalSetup: require.resolve('./src/support/excel-setup.ts'),
  globalTeardown: require.resolve('./src/support/excel-teardown.ts')
});
```

---

## 28. Oracle Database Validation

### 28.1 Oracle Database Testing Overview

#### Database Testing Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Oracle Database Testing Flow                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Test Actions  │    │   Database      │    │   Validation    │        │
│  │                 │    │   Operations    │    │                 │        │
│  │ • UI Actions    │    │ • Queries       │    │ • Data Checks   │        │
│  │ • API Calls     │    │ • Inserts       │    │ • State Verify  │        │
│  │ • Form Submits  │    │ • Updates       │    │ • Integrity     │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Oracle Connection Pool                          │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Connection  │  │ Transaction │  │ Query       │  │ Result  │  │    │
│  │  │ Management  │  │ Management  │  │ Execution   │  │ Set     │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Data Validation Layer                            │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Schema      │  │ Data        │  │ Constraint  │  │ Audit   │  │    │
│  │  │ Validation  │  │ Integrity   │  │ Validation  │  │ Trail   │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 28.2 Oracle Database Connection Management

#### Oracle Database Utilities

```typescript
// src/utils/database/OracleManager.ts
import oracledb from 'oracledb';
import { expect } from '@playwright/test';

export interface OracleConfig {
  host: string;
  port: number;
  serviceName: string;
  username: string;
  password: string;
  connectionPool?: {
    min: number;
    max: number;
    increment: number;
  };
}

export interface QueryResult {
  rows: any[];
  rowCount: number;
  columnNames: string[];
  executionTime: number;
}

export interface DatabaseValidation {
  tableName: string;
  expectedRowCount: number;
  actualRowCount: number;
  validationPassed: boolean;
  errorMessage?: string;
}

export class OracleManager {
  private connection: oracledb.Connection | null = null;
  private config: OracleConfig;

  constructor(config: OracleConfig) {
    this.config = config;
    this.initializeOracle();
  }

  // ==================== Connection Management ====================

  private async initializeOracle(): Promise<void> {
    try {
      // Set Oracle client configuration
      oracledb.initOracleClient({
        libDir: process.env.ORACLE_CLIENT_PATH || '/opt/oracle/instantclient_21_8'
      });

      // Configure connection pool
      const poolConfig = this.config.connectionPool || {
        min: 2,
        max: 10,
        increment: 1
      };

      await oracledb.createPool({
        user: this.config.username,
        password: this.config.password,
        connectString: `${this.config.host}:${this.config.port}/${this.config.serviceName}`,
        poolMin: poolConfig.min,
        poolMax: poolConfig.max,
        poolIncrement: poolConfig.increment,
        events: true,
        queueTimeout: 60000,
        poolTimeout: 60
      });

      console.log('Oracle connection pool created successfully');
    } catch (error) {
      throw new Error(`Failed to initialize Oracle: ${error.message}`);
    }
  }

  async getConnection(): Promise<oracledb.Connection> {
    try {
      if (!this.connection) {
        this.connection = await oracledb.getConnection();
      }
      return this.connection;
    } catch (error) {
      throw new Error(`Failed to get Oracle connection: ${error.message}`);
    }
  }

  async closeConnection(): Promise<void> {
    try {
      if (this.connection) {
        await this.connection.close();
        this.connection = null;
      }
    } catch (error) {
      console.error(`Error closing Oracle connection: ${error.message}`);
    }
  }

  async closePool(): Promise<void> {
    try {
      await oracledb.getPool().close();
      console.log('Oracle connection pool closed');
    } catch (error) {
      console.error(`Error closing Oracle pool: ${error.message}`);
    }
  }

  // ==================== Query Execution ====================

  async executeQuery(sql: string, bindParams: any[] = []): Promise<QueryResult> {
    const startTime = Date.now();
    let connection: oracledb.Connection | null = null;

    try {
      connection = await this.getConnection();

      const result = await connection.execute(sql, bindParams, {
        outFormat: oracledb.OUT_FORMAT_OBJECT,
        autoCommit: false
      });

      const executionTime = Date.now() - startTime;

      return {
        rows: result.rows || [],
        rowCount: result.rowsAffected || 0,
        columnNames: result.metaData?.map(col => col.name) || [],
        executionTime
      };
    } catch (error) {
      throw new Error(`Query execution failed: ${error.message}`);
    } finally {
      if (connection) {
        await connection.close();
      }
    }
  }

  async executeTransaction(operations: Array<{
    sql: string;
    bindParams?: any[];
  }>): Promise<void> {
    let connection: oracledb.Connection | null = null;

    try {
      connection = await this.getConnection();

      for (const operation of operations) {
        await connection.execute(operation.sql, operation.bindParams || []);
      }

      await connection.commit();
    } catch (error) {
      if (connection) {
        await connection.rollback();
      }
      throw new Error(`Transaction failed: ${error.message}`);
    } finally {
      if (connection) {
        await connection.close();
      }
    }
  }

  // ==================== Data Validation Methods ====================

  async validateTableExists(tableName: string): Promise<boolean> {
    try {
      const sql = `
        SELECT COUNT(*) as count 
        FROM user_tables 
        WHERE table_name = UPPER(:tableName)
      `;

      const result = await this.executeQuery(sql, [tableName]);
      return result.rows[0].COUNT > 0;
    } catch (error) {
      console.error(`Error validating table existence: ${error.message}`);
      return false;
    }
  }

  async validateTableRowCount(tableName: string, expectedCount: number): Promise<DatabaseValidation> {
    try {
      const sql = `SELECT COUNT(*) as count FROM ${tableName}`;
      const result = await this.executeQuery(sql);
      const actualCount = result.rows[0].COUNT;

      return {
        tableName,
        expectedRowCount: expectedCount,
        actualRowCount: actualCount,
        validationPassed: actualCount === expectedCount,
        errorMessage: actualCount !== expectedCount 
          ? `Expected ${expectedCount} rows, but found ${actualCount} rows`
          : undefined
      };
    } catch (error) {
      return {
        tableName,
        expectedRowCount: expectedCount,
        actualRowCount: 0,
        validationPassed: false,
        errorMessage: `Database error: ${error.message}`
      };
    }
  }

  async validateDataIntegrity(tableName: string, conditions: Record<string, any>): Promise<boolean> {
    try {
      const whereClause = Object.keys(conditions)
        .map(key => `${key} = :${key}`)
        .join(' AND ');

      const sql = `SELECT COUNT(*) as count FROM ${tableName} WHERE ${whereClause}`;
      const bindParams = Object.values(conditions);

      const result = await this.executeQuery(sql, bindParams);
      return result.rows[0].COUNT > 0;
    } catch (error) {
      console.error(`Error validating data integrity: ${error.message}`);
      return false;
    }
  }

  async validateColumnValues(tableName: string, columnName: string, expectedValues: any[]): Promise<boolean> {
    try {
      const placeholders = expectedValues.map(() => '?').join(',');
      const sql = `SELECT COUNT(*) as count FROM ${tableName} WHERE ${columnName} IN (${placeholders})`;

      const result = await this.executeQuery(sql, expectedValues);
      return result.rows[0].COUNT === expectedValues.length;
    } catch (error) {
      console.error(`Error validating column values: ${error.message}`);
      return false;
    }
  }

  async validateForeignKeyConstraint(
    parentTable: string,
    childTable: string,
    parentKey: string,
    childKey: string
  ): Promise<boolean> {
    try {
      const sql = `
        SELECT COUNT(*) as count 
        FROM ${childTable} c
        LEFT JOIN ${parentTable} p ON c.${childKey} = p.${parentKey}
        WHERE p.${parentKey} IS NULL
      `;

      const result = await this.executeQuery(sql);
      return result.rows[0].COUNT === 0;
    } catch (error) {
      console.error(`Error validating foreign key constraint: ${error.message}`);
      return false;
    }
  }

  // ==================== Data Manipulation Methods ====================

  async insertTestData(tableName: string, data: Record<string, any>): Promise<number> {
    try {
      const columns = Object.keys(data).join(', ');
      const placeholders = Object.keys(data).map(() => '?').join(', ');
      const values = Object.values(data);

      const sql = `INSERT INTO ${tableName} (${columns}) VALUES (${placeholders})`;

      const result = await this.executeQuery(sql, values);
      return result.rowCount;
    } catch (error) {
      throw new Error(`Failed to insert test data: ${error.message}`);
    }
  }

  async updateTestData(tableName: string, data: Record<string, any>, whereCondition: Record<string, any>): Promise<number> {
    try {
      const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ');
      const whereClause = Object.keys(whereCondition).map(key => `${key} = ?`).join(' AND ');

      const sql = `UPDATE ${tableName} SET ${setClause} WHERE ${whereClause}`;
      const bindParams = [...Object.values(data), ...Object.values(whereCondition)];

      const result = await this.executeQuery(sql, bindParams);
      return result.rowCount;
    } catch (error) {
      throw new Error(`Failed to update test data: ${error.message}`);
    }
  }

  async deleteTestData(tableName: string, whereCondition: Record<string, any>): Promise<number> {
    try {
      const whereClause = Object.keys(whereCondition).map(key => `${key} = ?`).join(' AND ');
      const sql = `DELETE FROM ${tableName} WHERE ${whereClause}`;
      const bindParams = Object.values(whereCondition);

      const result = await this.executeQuery(sql, bindParams);
      return result.rowCount;
    } catch (error) {
      throw new Error(`Failed to delete test data: ${error.message}`);
    }
  }

  async cleanupTestData(tableName: string, testDataIdentifier: string): Promise<void> {
    try {
      const sql = `DELETE FROM ${tableName} WHERE test_data_id = ?`;
      await this.executeQuery(sql, [testDataIdentifier]);
    } catch (error) {
      console.error(`Error cleaning up test data: ${error.message}`);
    }
  }

  // ==================== Performance Monitoring ====================

  async getTableStatistics(tableName: string): Promise<{
    rowCount: number;
    sizeInMB: number;
    lastAnalyzed: Date;
  }> {
    try {
      const sql = `
        SELECT 
          num_rows as row_count,
          bytes/1024/1024 as size_mb,
          last_analyzed
        FROM user_tables 
        WHERE table_name = UPPER(:tableName)
      `;

      const result = await this.executeQuery(sql, [tableName]);
      const row = result.rows[0];

      return {
        rowCount: row.ROW_COUNT || 0,
        sizeInMB: Math.round(row.SIZE_MB || 0),
        lastAnalyzed: row.LAST_ANALYZED || new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get table statistics: ${error.message}`);
    }
  }

  async monitorQueryPerformance(sql: string, bindParams: any[] = []): Promise<{
    executionTime: number;
    rowCount: number;
    memoryUsage: number;
  }> {
    const startTime = Date.now();
    const startMemory = process.memoryUsage().heapUsed;

    try {
      const result = await this.executeQuery(sql, bindParams);
      const endTime = Date.now();
      const endMemory = process.memoryUsage().heapUsed;

      return {
        executionTime: endTime - startTime,
        rowCount: result.rowCount,
        memoryUsage: endMemory - startMemory
      };
    } catch (error) {
      throw new Error(`Query performance monitoring failed: ${error.message}`);
    }
  }

  // ==================== Schema Validation ====================

  async validateTableSchema(tableName: string, expectedSchema: Record<string, string>): Promise<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  }> {
    const errors: string[] = [];
    const warnings: string[] = [];

    try {
      const sql = `
        SELECT column_name, data_type, nullable, data_length
        FROM user_tab_columns 
        WHERE table_name = UPPER(:tableName)
        ORDER BY column_id
      `;

      const result = await this.executeQuery(sql, [tableName]);

      for (const [expectedColumn, expectedType] of Object.entries(expectedSchema)) {
        const column = result.rows.find(row => 
          row.COLUMN_NAME.toLowerCase() === expectedColumn.toLowerCase()
        );

        if (!column) {
          errors.push(`Column '${expectedColumn}' not found in table '${tableName}'`);
        } else {
          if (column.DATA_TYPE.toLowerCase() !== expectedType.toLowerCase()) {
            errors.push(`Column '${expectedColumn}' has type '${column.DATA_TYPE}', expected '${expectedType}'`);
          }

          if (column.NULLABLE === 'Y' && expectedType.includes('NOT NULL')) {
            warnings.push(`Column '${expectedColumn}' allows NULL values`);
          }
        }
      }

      return {
        valid: errors.length === 0,
        errors,
        warnings
      };
    } catch (error) {
      errors.push(`Schema validation failed: ${error.message}`);
      return { valid: false, errors, warnings: [] };
    }
  }
}
```

### 28.3 Database Test Implementation

#### Oracle Database Test Suite

```typescript
// tests/database/oracle-validation.spec.ts
import { test, expect } from '@playwright/test';
import { OracleManager } from '@utils/database/OracleManager';

test.describe('Oracle Database Validation', () => {
  let oracleManager: OracleManager;

  test.beforeAll(async () => {
    oracleManager = new OracleManager({
      host: process.env.ORACLE_HOST || 'localhost',
      port: parseInt(process.env.ORACLE_PORT || '1521'),
      serviceName: process.env.ORACLE_SERVICE || 'XE',
      username: process.env.ORACLE_USERNAME || 'system',
      password: process.env.ORACLE_PASSWORD || 'oracle',
      connectionPool: {
        min: 2,
        max: 10,
        increment: 1
      }
    });
  });

  test.afterAll(async () => {
    await oracleManager.closePool();
  });

  test.describe('User Registration Database Tests', () => {
    test('should create user record in database after registration', async ({ page }) => {
      const testUser = {
        username: `testuser_${Date.now()}`,
        email: `test_${Date.now()}@example.com`,
        password: 'TestPass123!'
      };

      // Perform UI registration
      await page.goto('/register');
      await page.fill('[data-testid="username"]', testUser.username);
      await page.fill('[data-testid="email"]', testUser.email);
      await page.fill('[data-testid="password"]', testUser.password);
      await page.click('[data-testid="register-button"]');

      // Wait for registration to complete
      await expect(page.getByText('Registration successful')).toBeVisible();

      // Validate database record
      const validation = await oracleManager.validateDataIntegrity('USERS', {
        username: testUser.username,
        email: testUser.email
      });

      expect(validation).toBeTruthy();

      // Verify user count increased
      const userCountValidation = await oracleManager.validateTableRowCount('USERS', 1);
      expect(userCountValidation.validationPassed).toBeTruthy();

      // Cleanup test data
      await oracleManager.deleteTestData('USERS', { username: testUser.username });
    });

    test('should validate user table schema', async () => {
      const expectedSchema = {
        id: 'NUMBER',
        username: 'VARCHAR2',
        email: 'VARCHAR2',
        password_hash: 'VARCHAR2',
        created_at: 'DATE',
        updated_at: 'DATE',
        is_active: 'NUMBER'
      };

      const schemaValidation = await oracleManager.validateTableSchema('USERS', expectedSchema);

      expect(schemaValidation.valid).toBeTruthy();
      expect(schemaValidation.errors).toHaveLength(0);
    });
  });

  test.describe('Product Management Database Tests', () => {
    test('should insert product and validate foreign key constraints', async ({ page }) => {
      const testProduct = {
        name: `Test Product ${Date.now()}`,
        description: 'Test product description',
        price: 99.99,
        category_id: 1,
        stock_quantity: 100
      };

      // Insert product via API or UI
      await page.goto('/admin/products');
      await page.click('[data-testid="add-product"]');
      await page.fill('[data-testid="product-name"]', testProduct.name);
      await page.fill('[data-testid="product-description"]', testProduct.description);
      await page.fill('[data-testid="product-price"]', testProduct.price.toString());
      await page.selectOption('[data-testid="product-category"]', testProduct.category_id.toString());
      await page.fill('[data-testid="product-stock"]', testProduct.stock_quantity.toString());
      await page.click('[data-testid="save-product"]');

      // Validate product was created
      const productValidation = await oracleManager.validateDataIntegrity('PRODUCTS', {
        name: testProduct.name,
        price: testProduct.price
      });

      expect(productValidation).toBeTruthy();

      // Validate foreign key constraint
      const fkValidation = await oracleManager.validateForeignKeyConstraint(
        'CATEGORIES',
        'PRODUCTS',
        'id',
        'category_id'
      );

      expect(fkValidation).toBeTruthy();

      // Cleanup
      await oracleManager.deleteTestData('PRODUCTS', { name: testProduct.name });
    });

    test('should update product stock after purchase', async ({ page }) => {
      const initialStock = 100;
      const purchaseQuantity = 5;

      // Insert test product
      const productId = await oracleManager.insertTestData('PRODUCTS', {
        name: 'Test Product for Stock Update',
        price: 50.00,
        stock_quantity: initialStock,
        category_id: 1
      });

      // Perform purchase via UI
      await page.goto('/products');
      await page.click(`[data-testid="product-${productId}"]`);
      await page.fill('[data-testid="quantity"]', purchaseQuantity.toString());
      await page.click('[data-testid="add-to-cart"]');
      await page.click('[data-testid="checkout"]');
      await page.click('[data-testid="confirm-order"]');

      // Validate stock was updated
      const updatedStock = await oracleManager.executeQuery(
        'SELECT stock_quantity FROM products WHERE id = ?',
        [productId]
      );

      const expectedStock = initialStock - purchaseQuantity;
      expect(updatedStock.rows[0].STOCK_QUANTITY).toBe(expectedStock);

      // Cleanup
      await oracleManager.deleteTestData('PRODUCTS', { id: productId });
    });
  });

  test.describe('Order Processing Database Tests', () => {
    test('should create order and order items with proper relationships', async ({ page }) => {
      const testOrder = {
        user_id: 1,
        total_amount: 299.97,
        status: 'PENDING',
        created_at: new Date()
      };

      const testOrderItems = [
        { product_id: 1, quantity: 2, unit_price: 99.99 },
        { product_id: 2, quantity: 1, unit_price: 100.00 }
      ];

      // Create order via UI
      await page.goto('/checkout');
      await page.click('[data-testid="place-order"]');

      // Validate order was created
      const orderValidation = await oracleManager.validateDataIntegrity('ORDERS', {
        user_id: testOrder.user_id,
        status: testOrder.status
      });

      expect(orderValidation).toBeTruthy();

      // Validate order items were created
      for (const item of testOrderOrderItems) {
        const itemValidation = await oracleManager.validateDataIntegrity('ORDER_ITEMS', {
          product_id: item.product_id,
          quantity: item.quantity
        });

        expect(itemValidation).toBeTruthy();
      }

      // Validate foreign key relationships
      const orderFkValidation = await oracleManager.validateForeignKeyConstraint(
        'USERS',
        'ORDERS',
        'id',
        'user_id'
      );

      const orderItemFkValidation = await oracleManager.validateForeignKeyConstraint(
        'PRODUCTS',
        'ORDER_ITEMS',
        'id',
        'product_id'
      );

      expect(orderFkValidation).toBeTruthy();
      expect(orderItemFkValidation).toBeTruthy();
    });
  });

  test.describe('Database Performance Tests', () => {
    test('should execute queries within performance thresholds', async () => {
      const sql = `
        SELECT u.username, COUNT(o.id) as order_count, SUM(o.total_amount) as total_spent
        FROM users u
        LEFT JOIN orders o ON u.id = o.user_id
        WHERE u.created_at >= SYSDATE - 30
        GROUP BY u.id, u.username
        ORDER BY total_spent DESC
      `;

      const performance = await oracleManager.monitorQueryPerformance(sql);

      // Performance assertions
      expect(performance.executionTime).toBeLessThan(5000); // 5 seconds
      expect(performance.memoryUsage).toBeLessThan(50 * 1024 * 1024); // 50MB
    });

    test('should validate table statistics', async () => {
      const stats = await oracleManager.getTableStatistics('USERS');

      expect(stats.rowCount).toBeGreaterThan(0);
      expect(stats.sizeInMB).toBeGreaterThan(0);
      expect(stats.lastAnalyzed).toBeInstanceOf(Date);
    });
  });

  test.describe('Data Integrity Tests', () => {
    test('should maintain referential integrity', async () => {
      // Test foreign key constraints
      const constraints = [
        { parent: 'USERS', child: 'ORDERS', parentKey: 'id', childKey: 'user_id' },
        { parent: 'PRODUCTS', child: 'ORDER_ITEMS', parentKey: 'id', childKey: 'product_id' },
        { parent: 'CATEGORIES', child: 'PRODUCTS', parentKey: 'id', childKey: 'category_id' }
      ];

      for (const constraint of constraints) {
        const isValid = await oracleManager.validateForeignKeyConstraint(
          constraint.parent,
          constraint.child,
          constraint.parentKey,
          constraint.childKey
        );

        expect(isValid).toBeTruthy();
      }
    });

    test('should validate unique constraints', async () => {
      // Test unique constraints
      const uniqueConstraints = [
        { table: 'USERS', column: 'username' },
        { table: 'USERS', column: 'email' },
        { table: 'PRODUCTS', column: 'sku' }
      ];

      for (const constraint of uniqueConstraints) {
        const sql = `
          SELECT COUNT(*) as duplicate_count
          FROM ${constraint.table}
          GROUP BY ${constraint.column}
          HAVING COUNT(*) > 1
        `;

        const result = await oracleManager.executeQuery(sql);
        expect(result.rows[0].DUPLICATE_COUNT).toBe(0);
      }
    });
  });
});
```

### 28.4 Database Configuration

#### Oracle Database Configuration

```typescript
// src/config/database.ts
export interface DatabaseConfig {
  oracle: {
    host: string;
    port: number;
    serviceName: string;
    username: string;
    password: string;
    connectionPool: {
      min: number;
      max: number;
      increment: number;
    };
  };
}

export const databaseConfig: DatabaseConfig = {
  oracle: {
    host: process.env.ORACLE_HOST || 'localhost',
    port: parseInt(process.env.ORACLE_PORT || '1521'),
    serviceName: process.env.ORACLE_SERVICE || 'XE',
    username: process.env.ORACLE_USERNAME || 'system',
    password: process.env.ORACLE_PASSWORD || 'oracle',
    connectionPool: {
      min: 2,
      max: 10,
      increment: 1
    }
  }
};
```

### 28.5 Database Test Configuration

#### Database Test Configuration

```typescript
// playwright.config.database.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/database',
  timeout: 60_000, // Longer timeout for database tests
  expect: { timeout: 10_000 },

  // Database-specific settings
  use: {
    // Enable video for database tests
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',

    // Use consistent viewport
    viewport: { width: 1920, height: 1080 },

    // Enable tracing for debugging
    trace: 'on-first-retry'
  },

  // Database test projects
  projects: [
    {
      name: 'database-chromium',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /.*\.database\.spec\.ts/
    },
    {
      name: 'database-firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: /.*\.database\.spec\.ts/
    }
  ],

  // Database-specific reporter
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/database-html' }],
    ['json', { outputFile: 'reports/database-results.json' }]
  ],

  // Database test setup
  globalSetup: require.resolve('./src/support/database-setup.ts'),
  globalTeardown: require.resolve('./src/support/database-teardown.ts')
});
```

---

## 29. API Testing Framework

### 29.1 API Testing Overview

#### API Testing Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           API Testing Framework                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   API Client    │    │   Request       │    │   Response      │        │
│  │                 │    │   Builder       │    │   Validator     │        │
│  │ • HTTP Methods  │    │ • Headers       │    │ • Status Codes  │        │
│  │ • Authentication│    │ • Body Data     │    │ • JSON Schema   │        │
│  │ • Rate Limiting│    │ • Query Params  │    │ • Performance   │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Test Execution Engine                            │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Test Data   │  │ Request     │  │ Response    │  │ Report  │  │    │
│  │  │ Generator   │  │ Execution   │  │ Validation  │  │ Gen     │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Advanced Features                                │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Mock        │  │ Load        │  │ Security    │  │ Schema  │  │    │
│  │  │ Server      │  │ Testing     │  │ Testing     │  │ Valid   │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 29.2 API Client Implementation

#### Comprehensive API Client

```typescript
// src/utils/api/APIClient.ts
import { request, expect } from '@playwright/test';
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

  async authenticate(username: string, password: string): Promise<void> {
    try {
      const response = await this.requestContext.post('/api/auth/login', {
        data: { username, password }
      });

      if (response.ok()) {
        const data = await response.json();
        this.authToken = data.token;
      } else {
        throw new Error(`Authentication failed: ${response.status()}`);
      }
    } catch (error) {
      throw new Error(`Authentication error: ${error.message}`);
    }
  }

  async setAuthToken(token: string): Promise<void> {
    this.authToken = token;
  }

  async logout(): Promise<void> {
    try {
      if (this.authToken) {
        await this.requestContext.post('/api/auth/logout', {
          headers: { 'Authorization': `Bearer ${this.authToken}` }
        });
        this.authToken = null;
      }
    } catch (error) {
      console.error(`Logout error: ${error.message}`);
    }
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
      throw new Error(`Request failed: ${error.message}`);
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
      errors.push(`Schema validation error: ${error.message}`);
    }

    return { errors, warnings };
  }

  // ==================== Performance Testing ====================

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
        errors.push(`Iteration ${i + 1}: ${error.message}`);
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

  // ==================== Load Testing ====================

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
          results.push({ success: false, responseTime: 0, error: error.message });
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

  // ==================== Security Testing ====================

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
```

### 29.3 API Test Implementation

#### Comprehensive API Test Suite

```typescript
// tests/api/api-testing.spec.ts
import { test, expect } from '@playwright/test';
import { APIClient, APITestCase } from '@utils/api/APIClient';

test.describe('API Testing Framework', () => {
  let apiClient: APIClient;

  test.beforeAll(async ({ request }) => {
    apiClient = new APIClient(process.env.API_BASE_URL || 'https://api.example.com');
    // Initialize request context
    apiClient['requestContext'] = request;
  });

  test.describe('User Management API Tests', () => {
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

  test.describe('Authentication API Tests', () => {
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

  test.describe('Product API Tests', () => {
    test('should get all products', async () => {
      const response = await apiClient.get('/api/products');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBeTruthy();
      expect(response.body.length).toBeGreaterThan(0);

      // Validate product structure
      const product = response.body[0];
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('description');
    });

    test('should get product by ID', async () => {
      const productId = 1;
      const response = await apiClient.get(`/api/products/${productId}`);

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(productId);
      expect(response.body).toHaveProperty('name');
      expect(response.body).toHaveProperty('price');
    });

    test('should search products by query', async () => {
      const searchQuery = 'laptop';
      const response = await apiClient.get('/api/products/search', {
        params: { q: searchQuery }
      });

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBeTruthy();

      // Verify search results contain the query
      response.body.forEach((product: any) => {
        const productText = `${product.name} ${product.description}`.toLowerCase();
        expect(productText).toContain(searchQuery.toLowerCase());
      });
    });

    test('should filter products by category', async () => {
      const categoryId = 1;
      const response = await apiClient.get('/api/products', {
        params: { category: categoryId }
      });

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBeTruthy();

      // Verify all products belong to the specified category
      response.body.forEach((product: any) => {
        expect(product.categoryId).toBe(categoryId);
      });
    });
  });

  test.describe('Order API Tests', () => {
    test('should create order successfully', async () => {
      const orderData = {
        items: [
          { productId: 1, quantity: 2 },
          { productId: 2, quantity: 1 }
        ],
        shippingAddress: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001'
        }
      };

      const response = await apiClient.post('/api/orders', orderData);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('totalAmount');
      expect(response.body).toHaveProperty('status');
      expect(response.body.status).toBe('PENDING');
    });

    test('should get order history for user', async () => {
      // First authenticate
      await apiClient.authenticate('testuser', 'TestPass123!');

      const response = await apiClient.get('/api/orders');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBeTruthy();

      // Verify order structure
      if (response.body.length > 0) {
        const order = response.body[0];
        expect(order).toHaveProperty('id');
        expect(order).toHaveProperty('totalAmount');
        expect(order).toHaveProperty('status');
        expect(order).toHaveProperty('createdAt');
      }
    });

    test('should update order status', async () => {
      // Create order first
      const orderData = {
        items: [{ productId: 1, quantity: 1 }],
        shippingAddress: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001'
        }
      };

      const createResponse = await apiClient.post('/api/orders', orderData);
      const orderId = createResponse.body.id;

      // Update order status
      const updateData = { status: 'SHIPPED' };
      const updateResponse = await apiClient.patch(`/api/orders/${orderId}`, updateData);

      expect(updateResponse.status).toBe(200);
      expect(updateResponse.body.status).toBe('SHIPPED');
    });
  });

  test.describe('API Performance Tests', () => {
    test('should meet performance requirements', async () => {
      const performance = await apiClient.measurePerformance({
        method: 'GET',
        url: '/api/products'
      }, 20);

      expect(performance.averageResponseTime).toBeLessThan(1000); // 1 second
      expect(performance.successRate).toBeGreaterThan(95); // 95% success rate
      expect(performance.errors).toHaveLength(0);
    });

    test('should handle concurrent requests', async () => {
      const loadTest = await apiClient.loadTest({
        method: 'GET',
        url: '/api/products'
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

    test('should return valid JSON schema for products', async () => {
      const productSchema = {
        type: 'object',
        required: ['id', 'name', 'price'],
        properties: {
          id: { type: 'number' },
          name: { type: 'string' },
          price: { type: 'number' },
          description: { type: 'string' },
          categoryId: { type: 'number' },
          stockQuantity: { type: 'number' }
        }
      };

      const response = await apiClient.get('/api/products/1');
      const validation = await apiClient.validateResponse(response, {
        status: 200,
        schema: productSchema
      });

      expect(validation.valid).toBeTruthy();
      expect(validation.errors).toHaveLength(0);
    });
  });
});
```

### 29.4 API Test Configuration

#### API Test Configuration

```typescript
// playwright.config.api.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/api',
  timeout: 30_000,
  expect: { timeout: 10_000 },

  // API-specific settings
  use: {
    // No browser needed for API tests
    headless: true,

    // Base URL for API
    baseURL: process.env.API_BASE_URL || 'https://api.example.com',

    // Extra headers for API requests
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  },

  // API test projects
  projects: [
    {
      name: 'api-functional',
      testMatch: /.*\.api\.spec\.ts/
    },
    {
      name: 'api-performance',
      testMatch: /.*\.performance\.spec\.ts/
    },
    {
      name: 'api-security',
      testMatch: /.*\.security\.spec\.ts/
    }
  ],

  // API-specific reporter
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/api-html' }],
    ['json', { outputFile: 'reports/api-results.json' }]
  ],

  // API test setup
  globalSetup: require.resolve('./src/support/api-setup.ts'),
  globalTeardown: require.resolve('./src/support/api-teardown.ts')
});
```

---

## 30. Challenging Scenarios & Advanced Patterns

### 30.1 Dynamic Web Table with Pagination

#### Web Table Pagination Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    Dynamic Web Table with Pagination                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Table Search  │    │   Pagination    │    │   Action        │        │
│  │                 │    │   Navigation    │    │   Buttons       │        │
│  │ • Name Search   │    │ • Page Numbers  │    │ • View Button   │        │
│  │ • Filter Logic  │    │ • Next/Previous │    │ • Accept Button │        │
│  │ • Record Locate │    │ • Page Size     │    │ • Dynamic Row   │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Table Data Flow                                │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Current     │  │ Search      │  │ Navigate    │  │ Execute │  │    │
│  │  │ Page Data   │  │ Records     │  │ Pages       │  │ Action  │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Advanced Features                                │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Wait for    │  │ Handle      │  │ Retry       │  │ Error   │  │    │
│  │  │ Loading     │  │ Dynamic     │  │ Logic       │  │ Recovery│  │    │
│  │  │ States      │  │ Content     │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 30.2 Dynamic Table Utilities

#### Advanced Table Navigation Utilities

```typescript
// src/utils/table/DynamicTableManager.ts
import { Page, Locator, expect } from '@playwright/test';

export interface TableRecord {
  name: string;
  [key: string]: any;
}

export interface TableAction {
  type: 'view' | 'accept' | 'edit' | 'delete';
  buttonText?: string;
  confirmationRequired?: boolean;
}

export interface PaginationConfig {
  pageSize: number;
  maxPages: number;
  nextButtonSelector: string;
  previousButtonSelector: string;
  pageNumberSelector: string;
  loadingIndicatorSelector?: string;
}

export class DynamicTableManager {
  constructor(
    private page: Page,
    private tableSelector: string,
    private paginationConfig: PaginationConfig
  ) {}

  // ==================== Table Navigation Methods ====================

  async findRecordByName(
    recordName: string,
    action: TableAction,
    maxPages: number = 10
  ): Promise<boolean> {
    let currentPage = 1;
    let recordFound = false;

    while (currentPage <= maxPages && !recordFound) {
      console.log(`Searching for record "${recordName}" on page ${currentPage}`);

      // Wait for table to load
      await this.waitForTableLoad();

      // Check if record exists on current page
      const recordRow = await this.findRecordOnCurrentPage(recordName);

      if (recordRow) {
        console.log(`Record "${recordName}" found on page ${currentPage}`);
        await this.executeActionOnRecord(recordRow, action);
        recordFound = true;
        break;
      }

      // Check if there's a next page
      const hasNextPage = await this.hasNextPage();
      if (!hasNextPage) {
        console.log(`Record "${recordName}" not found after searching ${currentPage} pages`);
        break;
      }

      // Navigate to next page
      await this.goToNextPage();
      currentPage++;
    }

    return recordFound;
  }

  private async findRecordOnCurrentPage(recordName: string): Promise<Locator | null> {
    try {
      // Get all table rows
      const tableRows = this.page.locator(`${this.tableSelector} tbody tr`);
      const rowCount = await tableRows.count();

      // Search through each row
      for (let i = 0; i < rowCount; i++) {
        const row = tableRows.nth(i);

        // Get the name column (assuming it's the first column)
        const nameCell = row.locator('td').first();
        const cellText = await nameCell.textContent();

        if (cellText && cellText.trim().toLowerCase().includes(recordName.toLowerCase())) {
          console.log(`Found record "${recordName}" in row ${i + 1}`);
          return row;
        }
      }

      return null;
    } catch (error) {
      console.error(`Error finding record on current page: ${error.message}`);
      return null;
    }
  }

  private async executeActionOnRecord(recordRow: Locator, action: TableAction): Promise<void> {
    try {
      // Find the action button in the last column
      const lastColumn = recordRow.locator('td').last();
      const actionButton = lastColumn.locator('button, a').filter({
        hasText: new RegExp(action.type, 'i')
      });

      // Wait for button to be visible and clickable
      await actionButton.waitFor({ state: 'visible', timeout: 5000 });
      await expect(actionButton).toBeEnabled();

      // Click the action button
      await actionButton.click();

      // Handle confirmation if required
      if (action.confirmationRequired) {
        await this.handleConfirmationDialog();
      }

      console.log(`Successfully executed ${action.type} action on record`);
    } catch (error) {
      throw new Error(`Failed to execute action on record: ${error.message}`);
    }
  }

  // ==================== Pagination Methods ====================

  private async hasNextPage(): Promise<boolean> {
    try {
      const nextButton = this.page.locator(this.paginationConfig.nextButtonSelector);
      const isVisible = await nextButton.isVisible();
      const isEnabled = await nextButton.isEnabled();

      return isVisible && isEnabled;
    } catch (error) {
      console.error(`Error checking for next page: ${error.message}`);
      return false;
    }
  }

  private async goToNextPage(): Promise<void> {
    try {
      const nextButton = this.page.locator(this.paginationConfig.nextButtonSelector);

      // Wait for button to be clickable
      await nextButton.waitFor({ state: 'visible', timeout: 5000 });
      await expect(nextButton).toBeEnabled();

      // Click next button
      await nextButton.click();

      // Wait for table to reload
      await this.waitForTableLoad();

      console.log('Successfully navigated to next page');
    } catch (error) {
      throw new Error(`Failed to navigate to next page: ${error.message}`);
    }
  }

  private async goToPage(pageNumber: number): Promise<void> {
    try {
      const pageButton = this.page.locator(this.paginationConfig.pageNumberSelector)
        .filter({ hasText: pageNumber.toString() });

      await pageButton.waitFor({ state: 'visible', timeout: 5000 });
      await pageButton.click();

      await this.waitForTableLoad();
      console.log(`Successfully navigated to page ${pageNumber}`);
    } catch (error) {
      throw new Error(`Failed to navigate to page ${pageNumber}: ${error.message}`);
    }
  }

  // ==================== Table State Management ====================

  private async waitForTableLoad(): Promise<void> {
    try {
      // Wait for loading indicator to disappear (if exists)
      if (this.paginationConfig.loadingIndicatorSelector) {
        const loadingIndicator = this.page.locator(this.paginationConfig.loadingIndicatorSelector);
        await loadingIndicator.waitFor({ state: 'hidden', timeout: 10000 });
      }

      // Wait for table to be visible
      const table = this.page.locator(this.tableSelector);
      await table.waitFor({ state: 'visible', timeout: 10000 });

      // Wait for at least one row to be present
      const firstRow = table.locator('tbody tr').first();
      await firstRow.waitFor({ state: 'visible', timeout: 10000 });

      console.log('Table loaded successfully');
    } catch (error) {
      throw new Error(`Failed to wait for table load: ${error.message}`);
    }
  }

  private async handleConfirmationDialog(): Promise<void> {
    try {
      // Look for confirmation dialog
      const confirmButton = this.page.locator('button').filter({
        hasText: /confirm|yes|ok|accept/i
      });

      if (await confirmButton.isVisible()) {
        await confirmButton.click();
        console.log('Confirmed action in dialog');
      }
    } catch (error) {
      console.error(`Error handling confirmation dialog: ${error.message}`);
    }
  }

  // ==================== Advanced Search Methods ====================

  async searchAndExecuteAction(
    searchCriteria: Record<string, string>,
    action: TableAction,
    maxPages: number = 10
  ): Promise<boolean> {
    let currentPage = 1;
    let recordFound = false;

    while (currentPage <= maxPages && !recordFound) {
      await this.waitForTableLoad();

      // Search for record with multiple criteria
      const recordRow = await this.findRecordByCriteria(searchCriteria);

      if (recordRow) {
        await this.executeActionOnRecord(recordRow, action);
        recordFound = true;
        break;
      }

      if (!(await this.hasNextPage())) {
        break;
      }

      await this.goToNextPage();
      currentPage++;
    }

    return recordFound;
  }

  private async findRecordByCriteria(criteria: Record<string, string>): Promise<Locator | null> {
    try {
      const tableRows = this.page.locator(`${this.tableSelector} tbody tr`);
      const rowCount = await tableRows.count();

      for (let i = 0; i < rowCount; i++) {
        const row = tableRows.nth(i);
        const cells = row.locator('td');
        const cellCount = await cells.count();

        let matchesAllCriteria = true;

        // Check each criterion against the corresponding column
        for (const [key, value] of Object.entries(criteria)) {
          const columnIndex = this.getColumnIndex(key);
          if (columnIndex < cellCount) {
            const cellText = await cells.nth(columnIndex).textContent();
            if (!cellText || !cellText.toLowerCase().includes(value.toLowerCase())) {
              matchesAllCriteria = false;
              break;
            }
          } else {
            matchesAllCriteria = false;
            break;
          }
        }

        if (matchesAllCriteria) {
          return row;
        }
      }

      return null;
    } catch (error) {
      console.error(`Error finding record by criteria: ${error.message}`);
      return null;
    }
  }

  private getColumnIndex(columnName: string): number {
    // Map column names to indices (customize based on your table structure)
    const columnMap: Record<string, number> = {
      'name': 0,
      'email': 1,
      'status': 2,
      'date': 3,
      'amount': 4
    };

    return columnMap[columnName.toLowerCase()] || 0;
  }

  // ==================== Table Information Methods ====================

  async getTableInfo(): Promise<{
    totalRows: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
  }> {
    try {
      const tableRows = this.page.locator(`${this.tableSelector} tbody tr`);
      const totalRows = await tableRows.count();

      // Get current page number
      const currentPageElement = this.page.locator(this.paginationConfig.pageNumberSelector)
        .filter({ hasText: /active|current/i });
      const currentPage = currentPageElement.count() > 0 ? 1 : 1; // Default to 1

      // Get total pages (this might need customization based on your pagination structure)
      const pageButtons = this.page.locator(this.paginationConfig.pageNumberSelector);
      const totalPages = await pageButtons.count();

      return {
        totalRows,
        currentPage,
        totalPages,
        pageSize: this.paginationConfig.pageSize
      };
    } catch (error) {
      console.error(`Error getting table info: ${error.message}`);
      return {
        totalRows: 0,
        currentPage: 1,
        totalPages: 1,
        pageSize: this.paginationConfig.pageSize
      };
    }
  }

  async getAllRecordsFromCurrentPage(): Promise<TableRecord[]> {
    try {
      const records: TableRecord[] = [];
      const tableRows = this.page.locator(`${this.tableSelector} tbody tr`);
      const rowCount = await tableRows.count();

      for (let i = 0; i < rowCount; i++) {
        const row = tableRows.nth(i);
        const cells = row.locator('td');
        const cellCount = await cells.count();

        const record: TableRecord = {
          name: await cells.nth(0).textContent() || ''
        };

        // Add other columns as needed
        for (let j = 1; j < cellCount - 1; j++) { // Exclude last column (action buttons)
          const cellText = await cells.nth(j).textContent() || '';
          record[`column${j}`] = cellText.trim();
        }

        records.push(record);
      }

      return records;
    } catch (error) {
      console.error(`Error getting records from current page: ${error.message}`);
      return [];
    }
  }
}
```

### 30.3 Challenging Scenario Implementation

#### Web Table Pagination Test Scenario

```typescript
// tests/challenging/dynamic-table-pagination.spec.ts
import { test, expect } from '@playwright/test';
import { DynamicTableManager } from '@utils/table/DynamicTableManager';

test.describe('Dynamic Web Table with Pagination', () => {
  let tableManager: DynamicTableManager;

  test.beforeEach(async ({ page }) => {
    // Navigate to the page with the table
    await page.goto('/admin/users');

    // Initialize table manager
    tableManager = new DynamicTableManager(page, '.data-table', {
      pageSize: 10,
      maxPages: 50,
      nextButtonSelector: '[data-testid="next-page"]',
      previousButtonSelector: '[data-testid="previous-page"]',
      pageNumberSelector: '[data-testid="page-number"]',
      loadingIndicatorSelector: '.loading-spinner'
    });
  });

  test.describe('User Management Table Scenarios', () => {
    test('should find user by name and click view button across multiple pages', async ({ page }) => {
      const userName = 'John Doe';

      // Search for user across pages
      const recordFound = await tableManager.findRecordByName(userName, {
        type: 'view',
        buttonText: 'View',
        confirmationRequired: false
      });

      expect(recordFound).toBeTruthy();

      // Verify user details page is loaded
      await expect(page.getByText('User Details')).toBeVisible();
      await expect(page.getByText(userName)).toBeVisible();
    });

    test('should find user by name and click accept button with confirmation', async ({ page }) => {
      const userName = 'Jane Smith';

      // Search for user and accept
      const recordFound = await tableManager.findRecordByName(userName, {
        type: 'accept',
        buttonText: 'Accept',
        confirmationRequired: true
      });

      expect(recordFound).toBeTruthy();

      // Verify success message
      await expect(page.getByText('User accepted successfully')).toBeVisible();
    });

    test('should handle user not found scenario', async ({ page }) => {
      const nonExistentUser = 'Non Existent User';

      // Search for non-existent user
      const recordFound = await tableManager.findRecordByName(nonExistentUser, {
        type: 'view',
        buttonText: 'View'
      });

      expect(recordFound).toBeFalsy();

      // Verify no action was taken
      await expect(page.getByText('User Details')).not.toBeVisible();
    });

    test('should search by multiple criteria and execute action', async ({ page }) => {
      const searchCriteria = {
        name: 'John',
        email: 'john@example.com',
        status: 'Pending'
      };

      const recordFound = await tableManager.searchAndExecuteAction(searchCriteria, {
        type: 'accept',
        buttonText: 'Accept',
        confirmationRequired: true
      });

      expect(recordFound).toBeTruthy();
    });
  });

  test.describe('Order Management Table Scenarios', () => {
    test('should find order by customer name and view details', async ({ page }) => {
      const customerName = 'Alice Johnson';

      // Navigate to orders page
      await page.goto('/admin/orders');

      // Update table manager for orders table
      const ordersTableManager = new DynamicTableManager(page, '.orders-table', {
        pageSize: 15,
        maxPages: 30,
        nextButtonSelector: '[data-testid="orders-next-page"]',
        previousButtonSelector: '[data-testid="orders-previous-page"]',
        pageNumberSelector: '[data-testid="orders-page-number"]',
        loadingIndicatorSelector: '.orders-loading'
      });

      const recordFound = await ordersTableManager.findRecordByName(customerName, {
        type: 'view',
        buttonText: 'View Order',
        confirmationRequired: false
      });

      expect(recordFound).toBeTruthy();

      // Verify order details page
      await expect(page.getByText('Order Details')).toBeVisible();
      await expect(page.getByText(customerName)).toBeVisible();
    });

    test('should find order and approve it', async ({ page }) => {
      const customerName = 'Bob Wilson';

      await page.goto('/admin/orders');

      const ordersTableManager = new DynamicTableManager(page, '.orders-table', {
        pageSize: 15,
        maxPages: 30,
        nextButtonSelector: '[data-testid="orders-next-page"]',
        previousButtonSelector: '[data-testid="orders-previous-page"]',
        pageNumberSelector: '[data-testid="orders-page-number"]',
        loadingIndicatorSelector: '.orders-loading'
      });

      const recordFound = await ordersTableManager.findRecordByName(customerName, {
        type: 'accept',
        buttonText: 'Approve',
        confirmationRequired: true
      });

      expect(recordFound).toBeTruthy();

      // Verify approval success
      await expect(page.getByText('Order approved successfully')).toBeVisible();
    });
  });

  test.describe('Product Management Table Scenarios', () => {
    test('should find product by name and edit it', async ({ page }) => {
      const productName = 'Laptop Pro';

      await page.goto('/admin/products');

      const productsTableManager = new DynamicTableManager(page, '.products-table', {
        pageSize: 20,
        maxPages: 25,
        nextButtonSelector: '[data-testid="products-next-page"]',
        previousButtonSelector: '[data-testid="products-previous-page"]',
        pageNumberSelector: '[data-testid="products-page-number"]',
        loadingIndicatorSelector: '.products-loading'
      });

      const recordFound = await productsTableManager.findRecordByName(productName, {
        type: 'edit',
        buttonText: 'Edit',
        confirmationRequired: false
      });

      expect(recordFound).toBeTruthy();

      // Verify edit form is loaded
      await expect(page.getByText('Edit Product')).toBeVisible();
      await expect(page.getByDisplayValue(productName)).toBeVisible();
    });

    test('should find product and delete it with confirmation', async ({ page }) => {
      const productName = 'Old Product';

      await page.goto('/admin/products');

      const productsTableManager = new DynamicTableManager(page, '.products-table', {
        pageSize: 20,
        maxPages: 25,
        nextButtonSelector: '[data-testid="products-next-page"]',
        previousButtonSelector: '[data-testid="products-previous-page"]',
        pageNumberSelector: '[data-testid="products-page-number"]',
        loadingIndicatorSelector: '.products-loading'
      });

      const recordFound = await productsTableManager.findRecordByName(productName, {
        type: 'delete',
        buttonText: 'Delete',
        confirmationRequired: true
      });

      expect(recordFound).toBeTruthy();

      // Verify deletion success
      await expect(page.getByText('Product deleted successfully')).toBeVisible();
    });
  });

  test.describe('Advanced Table Operations', () => {
    test('should handle table with dynamic content loading', async ({ page }) => {
      await page.goto('/admin/users');

      // Wait for initial table load
      await tableManager.waitForTableLoad();

      // Get table information
      const tableInfo = await tableManager.getTableInfo();
      console.log('Table Info:', tableInfo);

      expect(tableInfo.totalRows).toBeGreaterThan(0);
      expect(tableInfo.currentPage).toBe(1);
    });

    test('should navigate through multiple pages and collect data', async ({ page }) => {
      await page.goto('/admin/users');

      const allRecords: any[] = [];
      let currentPage = 1;
      const maxPages = 3; // Limit for testing

      while (currentPage <= maxPages) {
        // Get records from current page
        const pageRecords = await tableManager.getAllRecordsFromCurrentPage();
        allRecords.push(...pageRecords);

        // Check if there's a next page
        if (await tableManager['hasNextPage']()) {
          await tableManager['goToNextPage']();
          currentPage++;
        } else {
          break;
        }
      }

      console.log(`Collected ${allRecords.length} records from ${currentPage - 1} pages`);
      expect(allRecords.length).toBeGreaterThan(0);
    });

    test('should handle table with different page sizes', async ({ page }) => {
      await page.goto('/admin/users');

      // Change page size to 25
      await page.selectOption('[data-testid="page-size-selector"]', '25');
      await tableManager.waitForTableLoad();

      // Verify more records are shown
      const tableInfo = await tableManager.getTableInfo();
      expect(tableInfo.totalRows).toBeGreaterThanOrEqual(25);
    });

    test('should handle table with search functionality', async ({ page }) => {
      await page.goto('/admin/users');

      // Enter search term
      await page.fill('[data-testid="table-search"]', 'John');
      await page.keyboard.press('Enter');

      // Wait for search results
      await tableManager.waitForTableLoad();

      // Verify search results
      const records = await tableManager.getAllRecordsFromCurrentPage();
      records.forEach(record => {
        expect(record.name.toLowerCase()).toContain('john');
      });
    });
  });

  test.describe('Error Handling and Edge Cases', () => {
    test('should handle table loading timeout', async ({ page }) => {
      // Navigate to a page that might be slow
      await page.goto('/admin/users?slow=true');

      try {
        await tableManager.waitForTableLoad();
      } catch (error) {
        // Should handle timeout gracefully
        console.log('Table load timeout handled:', error.message);
      }
    });

    test('should handle missing action buttons', async ({ page }) => {
      await page.goto('/admin/users');

      // Try to find a record that doesn't have the expected action button
      const recordFound = await tableManager.findRecordByName('User Without Actions', {
        type: 'view',
        buttonText: 'View'
      });

      // Should handle gracefully
      expect(recordFound).toBeFalsy();
    });

    test('should handle pagination with no results', async ({ page }) => {
      await page.goto('/admin/users');

      // Search for something that won't exist
      await page.fill('[data-testid="table-search"]', 'NonExistentUser12345');
      await page.keyboard.press('Enter');

      await tableManager.waitForTableLoad();

      // Verify no results message
      await expect(page.getByText('No records found')).toBeVisible();
    });
  });
});
```

### 30.4 Page Object for Dynamic Tables

#### Dynamic Table Page Object

```typescript
// src/pages/admin/DynamicTablePage.ts
import { BasePage } from '@pages/base/BasePage';
import { DynamicTableManager } from '@utils/table/DynamicTableManager';

export interface TableAction {
  type: 'view' | 'accept' | 'edit' | 'delete';
  buttonText?: string;
  confirmationRequired?: boolean;
}

export class DynamicTablePage extends BasePage {
  private tableManager: DynamicTableManager;

  constructor(page: any) {
    super(page);
    this.tableManager = new DynamicTableManager(page, '.data-table', {
      pageSize: 10,
      maxPages: 50,
      nextButtonSelector: '[data-testid="next-page"]',
      previousButtonSelector: '[data-testid="previous-page"]',
      pageNumberSelector: '[data-testid="page-number"]',
      loadingIndicatorSelector: '.loading-spinner'
    });
  }

  // ==================== Table Navigation Methods ====================

  async findAndExecuteAction(recordName: string, action: TableAction): Promise<boolean> {
    return await this.tableManager.findRecordByName(recordName, action);
  }

  async searchAndExecuteAction(
    criteria: Record<string, string>,
    action: TableAction
  ): Promise<boolean> {
    return await this.tableManager.searchAndExecuteAction(criteria, action);
  }

  async getTableInfo() {
    return await this.tableManager.getTableInfo();
  }

  async getAllRecordsFromCurrentPage() {
    return await this.tableManager.getAllRecordsFromCurrentPage();
  }

  // ==================== Table Search Methods ====================

  async searchTable(searchTerm: string): Promise<void> {
    await this.fill(this.byTestId('table-search'), searchTerm);
    await this.page.keyboard.press('Enter');
    await this.tableManager.waitForTableLoad();
  }

  async clearSearch(): Promise<void> {
    await this.click(this.byTestId('clear-search'));
    await this.tableManager.waitForTableLoad();
  }

  // ==================== Pagination Methods ====================

  async goToPage(pageNumber: number): Promise<void> {
    await this.tableManager['goToPage'](pageNumber);
  }

  async goToNextPage(): Promise<void> {
    await this.tableManager['goToNextPage']();
  }

  async goToPreviousPage(): Promise<void> {
    await this.click(this.byTestId('previous-page'));
    await this.tableManager.waitForTableLoad();
  }

  async changePageSize(pageSize: string): Promise<void> {
    await this.selectOption(this.byTestId('page-size-selector'), pageSize);
    await this.tableManager.waitForTableLoad();
  }

  // ==================== Table Filter Methods ====================

  async filterByStatus(status: string): Promise<void> {
    await this.selectOption(this.byTestId('status-filter'), status);
    await this.tableManager.waitForTableLoad();
  }

  async filterByDateRange(startDate: string, endDate: string): Promise<void> {
    await this.fill(this.byTestId('start-date'), startDate);
    await this.fill(this.byTestId('end-date'), endDate);
    await this.click(this.byTestId('apply-date-filter'));
    await this.tableManager.waitForTableLoad();
  }

  // ==================== Bulk Actions ====================

  async selectAllRecords(): Promise<void> {
    await this.click(this.byTestId('select-all-checkbox'));
  }

  async selectRecordByIndex(index: number): Promise<void> {
    const checkbox = this.page.locator('.data-table tbody tr').nth(index)
      .locator('input[type="checkbox"]');
    await checkbox.check();
  }

  async executeBulkAction(action: string): Promise<void> {
    await this.selectOption(this.byTestId('bulk-action-selector'), action);
    await this.click(this.byTestId('apply-bulk-action'));

    // Handle confirmation if needed
    const confirmButton = this.page.locator('button').filter({
      hasText: /confirm|yes|ok/i
    });

    if (await confirmButton.isVisible()) {
      await confirmButton.click();
    }
  }

  // ==================== Table Export Methods ====================

  async exportTableData(format: 'csv' | 'excel' | 'pdf'): Promise<void> {
    await this.click(this.byTestId('export-button'));
    await this.click(this.byTestId(`export-${format}`));

    // Wait for download to start
    await this.page.waitForEvent('download');
  }

  // ==================== Table Refresh Methods ====================

  async refreshTable(): Promise<void> {
    await this.click(this.byTestId('refresh-table'));
    await this.tableManager.waitForTableLoad();
  }

  async waitForTableUpdate(): Promise<void> {
    await this.tableManager.waitForTableLoad();
  }
}
```

### 30.5 Challenging Scenario Configuration

#### Dynamic Table Test Configuration

```typescript
// playwright.config.challenging.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/challenging',
  timeout: 60_000, // Longer timeout for complex scenarios
  expect: { timeout: 15_000 },

  // Challenging scenario settings
  use: {
    // Enable video for debugging complex scenarios
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',

    // Use consistent viewport
    viewport: { width: 1920, height: 1080 },

    // Enable slow motion for debugging
    launchOptions: {
      slowMo: process.env.DEBUG ? 1000 : 0
    }
  },

  // Challenging scenario projects
  projects: [
    {
      name: 'challenging-chromium',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /.*\.challenging\.spec\.ts/
    },
    {
      name: 'challenging-firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: /.*\.challenging\.spec\.ts/
    }
  ],

  // Challenging scenario reporter
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/challenging-html' }],
    ['json', { outputFile: 'reports/challenging-results.json' }]
  ],

  // Challenging scenario setup
  globalSetup: require.resolve('./src/support/challenging-setup.ts'),
  globalTeardown: require.resolve('./src/support/challenging-teardown.ts')
});
```

### 30.6 Additional Challenging Scenarios

#### Scenario 1: File Upload with Drag & Drop

```typescript
// tests/challenging/file-upload-drag-drop.spec.ts
import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';

test.describe('File Upload with Drag & Drop', () => {
  test('should upload file using drag and drop', async ({ page }) => {
    await page.goto('/upload');

    // Create a test file
    const testFilePath = join(__dirname, 'test-files', 'sample.pdf');
    const fileContent = readFileSync(testFilePath);

    // Get the drop zone
    const dropZone = page.locator('[data-testid="drop-zone"]');

    // Create a DataTransfer object
    const dataTransfer = await page.evaluateHandle(() => new DataTransfer());

    // Create a File object
    const file = await page.evaluateHandle(
      ([content, name]) => new File([content], name, { type: 'application/pdf' }),
      [fileContent, 'sample.pdf']
    );

    // Set the file in the DataTransfer
    await page.evaluateHandle(
      ([dataTransfer, file]) => dataTransfer.items.add(file),
      [dataTransfer, file]
    );

    // Trigger drag and drop events
    await dropZone.dispatchEvent('dragenter', { dataTransfer });
    await dropZone.dispatchEvent('dragover', { dataTransfer });
    await dropZone.dispatchEvent('drop', { dataTransfer });

    // Verify file is uploaded
    await expect(page.getByText('sample.pdf')).toBeVisible();
    await expect(page.getByText('File uploaded successfully')).toBeVisible();
  });
});
```

#### Scenario 2: Infinite Scroll with Dynamic Content

```typescript
// tests/challenging/infinite-scroll.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Infinite Scroll with Dynamic Content', () => {
  test('should load more content on scroll', async ({ page }) => {
    await page.goto('/products');

    // Get initial item count
    const initialItems = page.locator('[data-testid="product-item"]');
    const initialCount = await initialItems.count();

    // Scroll to bottom to trigger loading
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // Wait for new content to load
    await page.waitForFunction(() => {
      const items = document.querySelectorAll('[data-testid="product-item"]');
      return items.length > initialCount;
    }, { timeout: 10000 });

    // Verify more items are loaded
    const newCount = await initialItems.count();
    expect(newCount).toBeGreaterThan(initialCount);
  });
});
```

#### Scenario 3: Multi-Step Wizard with Validation

```typescript
// tests/challenging/multi-step-wizard.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Multi-Step Wizard with Validation', () => {
  test('should complete multi-step wizard with validation', async ({ page }) => {
    await page.goto('/wizard');

    // Step 1: Personal Information
    await page.fill('[data-testid="first-name"]', 'John');
    await page.fill('[data-testid="last-name"]', 'Doe');
    await page.fill('[data-testid="email"]', 'john.doe@example.com');
    await page.click('[data-testid="next-step"]');

    // Verify step 1 validation
    await expect(page.getByText('Step 1 completed')).toBeVisible();

    // Step 2: Address Information
    await page.fill('[data-testid="street"]', '123 Main St');
    await page.fill('[data-testid="city"]', 'New York');
    await page.selectOption('[data-testid="state"]', 'NY');
    await page.fill('[data-testid="zip"]', '10001');
    await page.click('[data-testid="next-step"]');

    // Verify step 2 validation
    await expect(page.getByText('Step 2 completed')).toBeVisible();

    // Step 3: Review and Submit
    await expect(page.getByText('John Doe')).toBeVisible();
    await expect(page.getByText('john.doe@example.com')).toBeVisible();
    await expect(page.getByText('123 Main St')).toBeVisible();

    await page.click('[data-testid="submit-wizard"]');

    // Verify completion
    await expect(page.getByText('Wizard completed successfully')).toBeVisible();
  });
});
```

#### Scenario 4: Real-time Chat Application

```typescript
// tests/challenging/real-time-chat.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Real-time Chat Application', () => {
  test('should send and receive messages in real-time', async ({ browser }) => {
    // Create two browser contexts for two users
    const context1 = await browser.newContext();
    const context2 = await browser.newContext();

    const page1 = await context1.newPage();
    const page2 = await context2.newPage();

    // Both users navigate to chat
    await page1.goto('/chat');
    await page2.goto('/chat');

    // User 1 sends a message
    await page1.fill('[data-testid="message-input"]', 'Hello from User 1!');
    await page1.click('[data-testid="send-button"]');

    // Wait for message to appear on both pages
    await expect(page1.getByText('Hello from User 1!')).toBeVisible();
    await expect(page2.getByText('Hello from User 1!')).toBeVisible();

    // User 2 sends a reply
    await page2.fill('[data-testid="message-input"]', 'Hello from User 2!');
    await page2.click('[data-testid="send-button"]');

    // Wait for reply to appear on both pages
    await expect(page1.getByText('Hello from User 2!')).toBeVisible();
    await expect(page2.getByText('Hello from User 2!')).toBeVisible();

    await context1.close();
    await context2.close();
  });
});
```

#### Scenario 5: Canvas Drawing Application

```typescript
// tests/challenging/canvas-drawing.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Canvas Drawing Application', () => {
  test('should draw on canvas and save drawing', async ({ page }) => {
    await page.goto('/drawing');

    const canvas = page.locator('[data-testid="drawing-canvas"]');

    // Draw a simple shape
    await page.evaluate(() => {
      const canvas = document.querySelector('[data-testid="drawing-canvas"]') as HTMLCanvasElement;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.beginPath();
        ctx.arc(100, 100, 50, 0, 2 * Math.PI);
        ctx.fillStyle = 'red';
        ctx.fill();
      }
    });

    // Save the drawing
    await page.click('[data-testid="save-drawing"]');

    // Verify drawing is saved
    await expect(page.getByText('Drawing saved successfully')).toBeVisible();
  });
});
```

#### Scenario 6: WebSocket Connection Testing

```typescript
// tests/challenging/websocket-connection.spec.ts
import { test, expect } from '@playwright/test';

test.describe('WebSocket Connection Testing', () => {
  test('should handle WebSocket connection and messages', async ({ page }) => {
    await page.goto('/websocket-test');

    // Wait for WebSocket connection
    await page.waitForFunction(() => {
      return window.websocket && window.websocket.readyState === WebSocket.OPEN;
    });

    // Send a message through WebSocket
    await page.evaluate(() => {
      window.websocket.send(JSON.stringify({ type: 'test', message: 'Hello WebSocket!' }));
    });

    // Wait for response
    await expect(page.getByText('Message received: Hello WebSocket!')).toBeVisible();
  });
});
```

---

## 31. Azure DevOps Integration

### 31.1 Azure DevOps Pipeline Overview

#### Azure DevOps Pipeline Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Azure DevOps Pipeline Flow                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Code Push     │    │   Pipeline      │    │   Test          │        │
│  │                 │    │   Trigger       │    │   Execution     │        │
│  │ • Git Push      │    │ • YAML Config   │    │ • Playwright    │        │
│  │ • PR Created    │    │ • Branch Rules  │    │ • Multi-Browser │        │
│  │ • Branch Merge  │    │ • Environment   │    │ • Parallel      │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Pipeline Stages                                │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Build       │  │ Test        │  │ Deploy      │  │ Report  │  │    │
│  │  │ Stage       │  │ Stage       │  │ Stage       │  │ Stage   │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Artifacts & Reports                             │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Test        │  │ Coverage    │  │ Performance │  │ Allure  │  │    │
│  │  │ Results     │  │ Reports     │  │ Reports     │  │ Reports │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 31.2 Azure DevOps Pipeline Configuration

#### Azure DevOps YAML Pipeline

```yaml
# azure-pipelines.yml
trigger:
  branches:
    include:
    - main
    - develop
    - feature/*
  paths:
    include:
    - src/**
    - tests/**
    - package.json
    - playwright.config.ts

pr:
  branches:
    include:
    - main
    - develop

pool:
  vmImage: 'ubuntu-latest'

variables:
  NODE_VERSION: '18.x'
  PLAYWRIGHT_BROWSERS_PATH: '0'
  CI: 'true'

stages:
- stage: Build
  displayName: 'Build and Install Dependencies'
  jobs:
  - job: Build
    displayName: 'Build Job'
    steps:
    - task: NodeTool@0
      displayName: 'Use Node.js $(NODE_VERSION)'
      inputs:
        versionSpec: '$(NODE_VERSION)'

    - script: |
        npm ci
      displayName: 'Install Dependencies'

    - script: |
        npx playwright install --with-deps
      displayName: 'Install Playwright Browsers'

    - script: |
        npm run build
      displayName: 'Build Application'

    - task: PublishBuildArtifacts@1
      displayName: 'Publish Build Artifacts'
      inputs:
        pathToPublish: 'dist'
        artifactName: 'build-artifacts'

- stage: Test
  displayName: 'Run Test Suite'
  dependsOn: Build
  jobs:
  - job: LintAndSecurity
    displayName: 'Lint and Security Check'
    steps:
    - download: current
      artifact: build-artifacts

    - script: |
        npm run lint
      displayName: 'Run ESLint'

    - script: |
        npm audit --audit-level moderate
      displayName: 'Security Audit'

    - script: |
        npm run type-check
      displayName: 'TypeScript Type Check'

  - job: UnitTests
    displayName: 'Unit Tests'
    steps:
    - download: current
      artifact: build-artifacts

    - script: |
        npm run test:unit
      displayName: 'Run Unit Tests'

    - task: PublishTestResults@2
      displayName: 'Publish Unit Test Results'
      inputs:
        testResultsFormat: 'JUnit'
        testResultsFiles: 'reports/unit-test-results.xml'
        mergeTestResults: true
        testRunTitle: 'Unit Tests'

  - job: E2ETests
    displayName: 'End-to-End Tests'
    strategy:
      matrix:
        chromium:
          browser: 'chromium'
          platform: 'linux'
        firefox:
          browser: 'firefox'
          platform: 'linux'
        webkit:
          browser: 'webkit'
          platform: 'linux'
        chromium-windows:
          browser: 'chromium'
          platform: 'windows-latest'
        firefox-windows:
          browser: 'firefox'
          platform: 'windows-latest'

    pool:
      vmImage: $(platform)

    steps:
    - download: current
      artifact: build-artifacts

    - task: NodeTool@0
      displayName: 'Use Node.js $(NODE_VERSION)'
      inputs:
        versionSpec: '$(NODE_VERSION)'

    - script: |
        npm ci
      displayName: 'Install Dependencies'

    - script: |
        npx playwright install $(browser)
      displayName: 'Install $(browser) Browser'

    - script: |
        npm run test:e2e -- --project=$(browser) --reporter=junit
      displayName: 'Run E2E Tests on $(browser)'
      env:
        CI: 'true'
        PLAYWRIGHT_BROWSERS_PATH: '0'

    - task: PublishTestResults@2
      displayName: 'Publish E2E Test Results'
      inputs:
        testResultsFormat: 'JUnit'
        testResultsFiles: 'reports/e2e-test-results.xml'
        mergeTestResults: true
        testRunTitle: 'E2E Tests - $(browser)'

    - task: PublishCodeCoverageResults@1
      displayName: 'Publish Coverage Report'
      inputs:
        codeCoverageTool: 'Cobertura'
        summaryFileLocation: 'reports/coverage/cobertura-coverage.xml'
        reportDirectory: 'reports/coverage'

    - task: PublishBuildArtifacts@1
      displayName: 'Publish Test Artifacts'
      inputs:
        pathToPublish: 'reports'
        artifactName: 'test-reports-$(browser)'

- stage: Performance
  displayName: 'Performance Testing'
  dependsOn: Test
  jobs:
  - job: PerformanceTests
    displayName: 'Performance Tests'
    steps:
    - download: current
      artifact: build-artifacts

    - script: |
        npm run test:performance
      displayName: 'Run Performance Tests'

    - task: PublishBuildArtifacts@1
      displayName: 'Publish Performance Reports'
      inputs:
        pathToPublish: 'reports/performance'
        artifactName: 'performance-reports'

- stage: Security
  displayName: 'Security Testing'
  dependsOn: Test
  jobs:
  - job: SecurityTests
    displayName: 'Security Tests'
    steps:
    - download: current
      artifact: build-artifacts

    - script: |
        npm run test:security
      displayName: 'Run Security Tests'

    - task: PublishBuildArtifacts@1
      displayName: 'Publish Security Reports'
      inputs:
        pathToPublish: 'reports/security'
        artifactName: 'security-reports'

- stage: Deploy
  displayName: 'Deploy to Environments'
  dependsOn: 
  - Test
  - Performance
  - Security
  condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'))
  jobs:
  - deployment: DeployToStaging
    displayName: 'Deploy to Staging'
    environment: 'staging'
    strategy:
      runOnce:
        deploy:
          steps:
          - download: current
            artifact: build-artifacts

          - script: |
              echo "Deploying to staging environment"
            displayName: 'Deploy to Staging'

  - deployment: DeployToProduction
    displayName: 'Deploy to Production'
    environment: 'production'
    dependsOn: DeployToStaging
    strategy:
      runOnce:
        deploy:
          steps:
          - download: current
            artifact: build-artifacts

          - script: |
              echo "Deploying to production environment"
            displayName: 'Deploy to Production'

- stage: Report
  displayName: 'Generate and Publish Reports'
  dependsOn: 
  - Test
  - Performance
  - Security
  jobs:
  - job: GenerateReports
    displayName: 'Generate Reports'
    steps:
    - download: current
      artifact: test-reports-chromium

    - download: current
      artifact: test-reports-firefox

    - download: current
      artifact: test-reports-webkit

    - download: current
      artifact: performance-reports

    - download: current
      artifact: security-reports

    - script: |
        npm run generate:allure-report
      displayName: 'Generate Allure Report'

    - task: PublishBuildArtifacts@1
      displayName: 'Publish Allure Report'
      inputs:
        pathToPublish: 'reports/allure-report'
        artifactName: 'allure-report'

    - task: PublishBuildArtifacts@1
      displayName: 'Publish HTML Report'
      inputs:
        pathToPublish: 'reports/html'
        artifactName: 'html-report'
```

### 31.3 Azure DevOps Environment Configuration

#### Environment Setup

```yaml
# environments/staging.yml
name: staging
variables:
  - name: APP_URL
    value: 'https://staging.example.com'
  - name: API_URL
    value: 'https://api-staging.example.com'
  - name: DATABASE_URL
    value: 'staging-db.example.com'
  - name: TEST_USER_EMAIL
    value: 'test@staging.example.com'
  - name: TEST_USER_PASSWORD
    secret: true
    value: 'staging-test-password'

# environments/production.yml
name: production
variables:
  - name: APP_URL
    value: 'https://example.com'
  - name: API_URL
    value: 'https://api.example.com'
  - name: DATABASE_URL
    value: 'prod-db.example.com'
  - name: TEST_USER_EMAIL
    value: 'test@example.com'
  - name: TEST_USER_PASSWORD
    secret: true
    value: 'prod-test-password'
```

### 31.4 Azure DevOps Service Connections

#### Service Connection Configuration

```yaml
# service-connections.yml
resources:
  serviceConnections:
  - serviceConnection: 'azure-subscription'
    type: 'azure'
    endpoint: 'Azure Subscription'

  - serviceConnection: 'github-connection'
    type: 'github'
    endpoint: 'GitHub Connection'

  - serviceConnection: 'docker-registry'
    type: 'dockerRegistry'
    endpoint: 'Docker Registry'
```

### 31.5 Azure DevOps Release Pipeline

#### Release Pipeline Configuration

```yaml
# release-pipeline.yml
trigger:
  branches:
    include:
    - main

stages:
- stage: DeployToStaging
  displayName: 'Deploy to Staging'
  jobs:
  - deployment: DeployStaging
    environment: 'staging'
    strategy:
      runOnce:
        deploy:
          steps:
          - task: DownloadBuildArtifacts@1
            inputs:
              buildType: 'current'
              artifactName: 'build-artifacts'
              downloadPath: '$(System.ArtifactsDirectory)'

          - task: AzureWebApp@1
            inputs:
              azureSubscription: 'azure-subscription'
              appName: 'staging-app'
              package: '$(System.ArtifactsDirectory)/build-artifacts'

          - script: |
              echo "Running smoke tests on staging"
              npm run test:smoke -- --baseURL=$(APP_URL)
            displayName: 'Smoke Tests'
            env:
              APP_URL: $(APP_URL)

- stage: DeployToProduction
  displayName: 'Deploy to Production'
  dependsOn: DeployToStaging
  condition: succeeded()
  jobs:
  - deployment: DeployProduction
    environment: 'production'
    strategy:
      runOnce:
        deploy:
          steps:
          - task: DownloadBuildArtifacts@1
            inputs:
              buildType: 'current'
              artifactName: 'build-artifacts'
              downloadPath: '$(System.ArtifactsDirectory)'

          - task: AzureWebApp@1
            inputs:
              azureSubscription: 'azure-subscription'
              appName: 'production-app'
              package: '$(System.ArtifactsDirectory)/build-artifacts'

          - script: |
              echo "Running smoke tests on production"
              npm run test:smoke -- --baseURL=$(APP_URL)
            displayName: 'Smoke Tests'
            env:
              APP_URL: $(APP_URL)
```

### 31.6 Azure DevOps Test Plans Integration

#### Test Plan Configuration

```yaml
# test-plans.yml
- task: PublishTestResults@2
  displayName: 'Publish Test Results to Test Plans'
  inputs:
    testResultsFormat: 'JUnit'
    testResultsFiles: 'reports/e2e-test-results.xml'
    testRunTitle: 'Automated E2E Tests'
    testRunIdentifier: '$(Build.BuildId)'
    testRunPublishResults: true
    testRunUpdateResults: true
    testRunCreateNew: true
    testRunName: 'E2E Test Run - $(Build.BuildNumber)'
    testRunDescription: 'Automated test run for build $(Build.BuildNumber)'
    testRunConfiguration: 'Chrome'
    testRunEnvironment: '$(Environment.Name)'
```

### 31.7 Azure DevOps Dashboard Widgets

#### Dashboard Configuration

```json
// dashboard-widgets.json
{
  "widgets": [
    {
      "name": "Test Results",
      "type": "TestResultsWidget",
      "settings": {
        "testPlanId": "123",
        "testSuiteId": "456",
        "timeRange": "7d"
      }
    },
    {
      "name": "Build Status",
      "type": "BuildStatusWidget",
      "settings": {
        "definitionId": "789",
        "branch": "main"
      }
    },
    {
      "name": "Code Coverage",
      "type": "CodeCoverageWidget",
      "settings": {
        "buildDefinitionId": "789",
        "coverageType": "line"
      }
    }
  ]
}
```

---

## 32. Git and GitHub Workflow

### 32.1 Git Workflow Overview

#### Git Workflow Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Git Workflow Flow                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Local         │    │   Remote        │    │   CI/CD         │        │
│  │   Development   │    │   Repository    │    │   Integration   │        │
│  │                 │    │                 │    │                 │        │
│  │ • Feature       │    │ • Push/Pull     │    │ • Auto Build    │        │
│  │   Branches      │    │ • Merge         │    │ • Auto Test     │        │
│  │ • Commits       │    │ • PR Review     │    │ • Auto Deploy   │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Branch Strategy                                │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Main        │  │ Develop     │  │ Feature     │  │ Hotfix  │  │    │
│  │  │ Branch      │  │ Branch      │  │ Branches    │  │ Branch  │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Workflow Stages                                │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Code        │  │ Review      │  │ Merge       │  │ Deploy  │  │    │
│  │  │ Development │  │ Process     │  │ Process     │  │ Process │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 32.2 Git Configuration and Setup

#### Git Initial Configuration

```bash
# ==================== Git Global Configuration ====================

# Set your identity
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Set default branch name
git config --global init.defaultBranch main

# Configure line ending behavior
git config --global core.autocrlf true  # Windows
git config --global core.autocrlf input # Linux/Mac

# Set default editor
git config --global core.editor "code --wait"  # VS Code
git config --global core.editor "vim"          # Vim
git config --global core.editor "nano"         # Nano

# Configure credential helper
git config --global credential.helper store    # Store permanently
git config --global credential.helper cache    # Cache temporarily

# Set up aliases for common commands
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'

# Configure merge strategy
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd 'code --wait $MERGED'

# Set up GPG signing (optional)
git config --global user.signingkey YOUR_GPG_KEY_ID
git config --global commit.gpgsign true
git config --global tag.gpgsign true
```

#### Repository Setup Commands

```bash
# ==================== Repository Initialization ====================

# Initialize a new repository
git init

# Clone an existing repository
git clone https://github.com/username/repository.git
git clone https://github.com/username/repository.git my-project-name
git clone --branch develop https://github.com/username/repository.git

# Clone with specific depth (for large repositories)
git clone --depth 1 https://github.com/username/repository.git

# Clone with specific branch only
git clone --single-branch --branch main https://github.com/username/repository.git

# Add remote repository
git remote add origin https://github.com/username/repository.git
git remote add upstream https://github.com/original-owner/repository.git

# List remote repositories
git remote -v

# Remove remote repository
git remote remove origin
```

### 32.3 Git Branching Strategy

#### Branch Management Commands

```bash
# ==================== Branch Operations ====================

# Create and switch to new branch
git checkout -b feature/user-authentication
git switch -c feature/user-authentication  # Git 2.23+

# List all branches
git branch                    # Local branches
git branch -r                 # Remote branches
git branch -a                 # All branches

# Switch between branches
git checkout main
git switch main               # Git 2.23+

# Delete branch
git branch -d feature/old-feature          # Safe delete
git branch -D feature/old-feature          # Force delete

# Rename branch
git branch -m old-branch-name new-branch-name

# Merge branch into current branch
git merge feature/user-authentication

# Rebase current branch onto another
git rebase main

# Push branch to remote
git push -u origin feature/user-authentication  # Set upstream
git push origin feature/user-authentication      # Push without setting upstream

# Delete remote branch
git push origin --delete feature/old-feature

# Fetch all remote branches
git fetch --all

# Track remote branch
git checkout -b feature/new-feature origin/feature/new-feature
```

#### Git Flow Workflow

```bash
# ==================== Git Flow Implementation ====================

# Initialize git flow
git flow init

# Start a new feature
git flow feature start user-authentication

# Finish a feature (merge to develop)
git flow feature finish user-authentication

# Start a release
git flow release start 1.0.0

# Finish a release (merge to main and develop)
git flow release finish 1.0.0

# Start a hotfix
git flow hotfix start critical-bug-fix

# Finish a hotfix (merge to main and develop)
git flow hotfix finish critical-bug-fix
```

### 32.4 Git Commit Management

#### Commit Commands and Best Practices

```bash
# ==================== Commit Operations ====================

# Stage files for commit
git add filename.txt                    # Add specific file
git add .                              # Add all files
git add *.js                           # Add all JS files
git add src/                           # Add entire directory
git add -p filename.txt                # Interactive staging

# Commit with message
git commit -m "Add user authentication feature"
git commit -m "feat: add user authentication"  # Conventional commits
git commit -m "fix: resolve login issue"       # Bug fix
git commit -m "docs: update README"            # Documentation
git commit -m "test: add login tests"          # Tests
git commit -m "refactor: simplify auth logic"  # Refactoring

# Amend last commit
git commit --amend -m "Updated commit message"
git add forgotten-file.txt
git commit --amend --no-edit           # Add file to last commit

# Interactive rebase for multiple commits
git rebase -i HEAD~3                   # Edit last 3 commits

# Reset commits
git reset --soft HEAD~1                # Keep changes staged
git reset --mixed HEAD~1               # Keep changes unstaged
git reset --hard HEAD~1                # Discard changes completely

# Cherry-pick commits
git cherry-pick abc123def              # Apply specific commit
git cherry-pick abc123def..def456ghi   # Apply range of commits
```

#### Conventional Commits Format

```bash
# ==================== Conventional Commits ====================

# Format: <type>[optional scope]: <description>
# Types: feat, fix, docs, style, refactor, test, chore

# Feature commits
git commit -m "feat: add user authentication"
git commit -m "feat(auth): implement OAuth2 login"

# Bug fix commits
git commit -m "fix: resolve login validation issue"
git commit -m "fix(auth): handle expired tokens properly"

# Documentation commits
git commit -m "docs: update API documentation"
git commit -m "docs(readme): add installation instructions"

# Style commits
git commit -m "style: format code according to style guide"
git commit -m "style(components): fix indentation"

# Refactor commits
git commit -m "refactor: simplify authentication logic"
git commit -m "refactor(auth): extract token validation"

# Test commits
git commit -m "test: add unit tests for auth module"
git commit -m "test(auth): add integration tests"

# Chore commits
git commit -m "chore: update dependencies"
git commit -m "chore(deps): upgrade playwright to v1.40"
```

### 32.5 Git History and Logging

#### History Management Commands

```bash
# ==================== History and Logging ====================

# View commit history
git log                                # Full history
git log --oneline                      # Compact history
git log --graph --oneline --all        # Graphical history
git log --author="John Doe"            # Filter by author
git log --since="2023-01-01"          # Filter by date
git log --grep="bug fix"               # Filter by commit message

# View specific commit
git show abc123def                     # Show commit details
git show abc123def --stat              # Show with file changes
git show abc123def --name-only         # Show only file names

# Compare commits
git diff HEAD~1 HEAD                   # Compare with previous commit
git diff main feature/new-feature      # Compare branches
git diff --cached                      # Compare staged changes

# View file history
git log --follow filename.txt          # Follow file renames
git blame filename.txt                 # Line-by-line history

# Search in history
git log -S "authentication"            # Search for text in commits
git log -G "regex pattern"             # Search with regex
```

### 32.6 Git Stashing and Work-in-Progress

#### Stash Management

```bash
# ==================== Stash Operations ====================

# Stash current changes
git stash                              # Stash all changes
git stash push -m "WIP: auth feature"  # Stash with message
git stash -u                           # Include untracked files

# List stashes
git stash list                         # Show all stashes

# Apply stashes
git stash apply                        # Apply latest stash
git stash apply stash@{1}              # Apply specific stash
git stash pop                         # Apply and remove stash
git stash pop stash@{2}               # Apply and remove specific stash

# Show stash contents
git stash show                         # Show latest stash
git stash show -p                      # Show with diff
git stash show stash@{1}              # Show specific stash

# Drop stashes
git stash drop                         # Drop latest stash
git stash drop stash@{1}               # Drop specific stash
git stash clear                        # Drop all stashes

# Create branch from stash
git stash branch new-branch stash@{1}  # Create branch from stash
```

### 32.7 Git Remote Management

#### Remote Repository Operations

```bash
# ==================== Remote Operations ====================

# Add remote repositories
git remote add origin https://github.com/username/repo.git
git remote add upstream https://github.com/original/repo.git

# List remotes
git remote -v                          # Show all remotes
git remote show origin                 # Show remote details

# Remove remote
git remote remove upstream

# Rename remote
git remote rename origin upstream

# Fetch from remote
git fetch origin                       # Fetch from origin
git fetch --all                        # Fetch from all remotes
git fetch origin main                  # Fetch specific branch

# Pull from remote
git pull origin main                   # Pull and merge
git pull --rebase origin main          # Pull with rebase

# Push to remote
git push origin main                   # Push to specific branch
git push -u origin feature/new-feature # Push and set upstream
git push --force-with-lease origin main # Safe force push

# Push all branches
git push --all origin

# Push tags
git push origin --tags                 # Push all tags
git push origin v1.0.0                 # Push specific tag
```

### 32.8 GitHub Workflow Integration

#### GitHub-Specific Commands and Workflows

```bash
# ==================== GitHub Workflow ====================

# Fork workflow
git remote add upstream https://github.com/original/repo.git
git fetch upstream
git merge upstream/main

# Pull Request workflow
git checkout -b feature/new-feature
git add .
git commit -m "feat: add new feature"
git push -u origin feature/new-feature

# After PR is merged
git checkout main
git pull origin main
git branch -d feature/new-feature
git push origin --delete feature/new-feature

# GitHub CLI commands (if installed)
gh repo clone username/repository
gh pr create --title "Add new feature" --body "Description"
gh pr list
gh pr view 123
gh pr merge 123
gh issue create --title "Bug report" --body "Description"
gh issue list
gh issue view 456
```

#### GitHub Actions Integration

```yaml
# ==================== GitHub Actions Workflow ====================

# .github/workflows/playwright.yml
name: Playwright Tests
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4

    - uses: actions/setup-node@v4
      with:
        node-version: 18

    - name: Install dependencies
      run: npm ci

    - name: Install Playwright Browsers
      run: npx playwright install --with-deps

    - name: Run Playwright tests
      run: npx playwright test

    - uses: actions/upload-artifact@v4
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

### 32.9 Git Hooks and Automation

#### Git Hooks Configuration

```bash
# ==================== Git Hooks ====================

# Pre-commit hook (save as .git/hooks/pre-commit)
#!/bin/sh
# Run linting before commit
npm run lint
if [ $? -ne 0 ]; then
  echo "Linting failed. Commit aborted."
  exit 1
fi

# Run tests before commit
npm run test
if [ $? -ne 0 ]; then
  echo "Tests failed. Commit aborted."
  exit 1
fi

# Pre-push hook (save as .git/hooks/pre-push)
#!/bin/sh
# Run full test suite before push
npm run test:e2e
if [ $? -ne 0 ]; then
  echo "E2E tests failed. Push aborted."
  exit 1
fi

# Make hooks executable
chmod +x .git/hooks/pre-commit
chmod +x .git/hooks/pre-push
```

#### Husky Configuration

```json
// package.json
{
  "scripts": {
    "prepare": "husky install"
  },
  "devDependencies": {
    "husky": "^8.0.0",
    "lint-staged": "^13.0.0"
  },
  "lint-staged": {
    "*.{js,ts}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,md}": [
      "prettier --write"
    ]
  }
}
```

```bash
# Install and configure Husky
npm install --save-dev husky lint-staged
npx husky install
npx husky add .husky/pre-commit "npx lint-staged"
npx husky add .husky/pre-push "npm run test:e2e"
```

### 32.10 Git Troubleshooting and Advanced Commands

#### Troubleshooting Commands

```bash
# ==================== Troubleshooting ====================

# Check repository status
git status
git status --porcelain              # Machine-readable output

# Check for conflicts
git diff --name-only --diff-filter=U

# Resolve merge conflicts
git mergetool                       # Use configured merge tool
git add resolved-file.txt           # Mark as resolved
git commit                          # Complete merge

# Reset repository state
git reset --hard HEAD               # Reset to last commit
git clean -fd                       # Remove untracked files
git reflog                          # View reflog for recovery

# Recover lost commits
git reflog                          # Find lost commit hash
git checkout -b recovery-branch abc123def

# Fix detached HEAD
git checkout main                   # Return to main branch
git branch temp-branch              # Create branch from detached HEAD
git checkout temp-branch
git checkout main
git merge temp-branch

# Clean up repository
git gc                              # Garbage collection
git prune                           # Remove unreferenced objects
git fsck                            # Check repository integrity
```

#### Advanced Git Commands

```bash
# ==================== Advanced Commands ====================

# Bisect for finding bad commits
git bisect start
git bisect bad                      # Mark current as bad
git bisect good abc123def           # Mark commit as good
git bisect run npm test             # Automate bisect with test
git bisect reset                    # Exit bisect mode

# Submodules
git submodule add https://github.com/user/repo.git
git submodule update --init --recursive
git submodule foreach git pull origin main

# Worktree (multiple working directories)
git worktree add ../feature-branch feature/new-feature
git worktree list
git worktree remove ../feature-branch

# Git notes
git notes add -m "Additional information" abc123def
git notes show abc123def
git notes edit abc123def

# Git archive
git archive --format=zip --output=release.zip main
git archive --format=tar.gz --output=release.tar.gz v1.0.0

# Git bundle (for offline transfer)
git bundle create repo.bundle --all
git clone repo.bundle repo-copy
```

### 32.11 Git Best Practices and Workflow

#### Best Practices Checklist

```bash
# ==================== Git Best Practices ====================

# 1. Commit Message Guidelines
# ✅ Use conventional commits format
# ✅ Write clear, descriptive messages
# ✅ Keep commits atomic and focused

# 2. Branch Naming Conventions
# ✅ feature/descriptive-name
# ✅ bugfix/issue-description
# ✅ hotfix/critical-fix
# ✅ release/version-number

# 3. Regular Operations
# ✅ Pull latest changes before starting work
# ✅ Create feature branches from main/develop
# ✅ Keep commits small and focused
# ✅ Test before committing
# ✅ Use meaningful commit messages

# 4. Code Review Process
# ✅ Create pull requests for all changes
# ✅ Request reviews from team members
# ✅ Address review comments promptly
# ✅ Squash commits before merging

# 5. Repository Maintenance
# ✅ Regular cleanup of merged branches
# ✅ Update dependencies regularly
# ✅ Monitor repository size
# ✅ Backup important branches
```

#### Visual Testing Strategy

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Visual Testing Strategy                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Baseline      │    │   Comparison    │    │   Reporting     │        │
│  │   Generation    │    │   Engine        │    │   & Analysis    │        │
│  │                 │    │                 │    │                 │        │
│  │ • Screenshot    │    │ • Pixel-by-pixel│    │ • Diff Reports  │        │
│  │ • Component     │    │ • Layout diff   │    │ • Approval      │        │
│  │ • Full page     │    │ • Color diff    │    │ • Automation    │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Visual Testing Pipeline                          │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Capture     │  │ Compare     │  │ Analyze     │  │ Report  │  │    │
│  │  │ Screenshots │  │ Images      │  │ Differences │  │ Results │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 26.2 Visual Testing Implementation

#### Visual Testing Utilities

```typescript
// src/utils/visual/VisualTesting.ts
import { Page, expect } from '@playwright/test';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

export interface VisualTestConfig {
  threshold: number;
  tolerance: number;
  ignoreRegions: Array<{ x: number; y: number; width: number; height: number }>;
  maskSelectors: string[];
}

export class VisualTesting {
  constructor(
    private page: Page,
    private config: VisualTestConfig = {
      threshold: 0.1,
      tolerance: 0.02,
      ignoreRegions: [],
      maskSelectors: []
    }
  ) {}

  async captureScreenshot(name: string, selector?: string): Promise<Buffer> {
    // Wait for page to be stable
    await this.page.waitForLoadState('networkidle');

    // Hide dynamic elements
    await this.hideDynamicElements();

    // Mask specified selectors
    await this.maskElements();

    let screenshot: Buffer;

    if (selector) {
      // Capture specific element
      const element = this.page.locator(selector);
      await element.waitFor({ state: 'visible' });
      screenshot = await element.screenshot();
    } else {
      // Capture full page
      screenshot = await this.page.screenshot({ 
        fullPage: true,
        animations: 'disabled'
      });
    }

    return screenshot;
  }

  async compareScreenshots(
    current: Buffer,
    baseline: Buffer,
    diffPath: string
  ): Promise<{ passed: boolean; diffPercentage: number; diffImage?: Buffer }> {
    const currentPNG = PNG.sync.read(current);
    const baselinePNG = PNG.sync.read(baseline);

    const { width, height } = currentPNG;
    const diff = new PNG({ width, height });

    const numDiffPixels = pixelmatch(
      currentPNG.data,
      baselinePNG.data,
      diff.data,
      width,
      height,
      { threshold: this.config.threshold }
    );

    const diffPercentage = (numDiffPixels / (width * height)) * 100;
    const passed = diffPercentage <= this.config.tolerance;

    let diffImage: Buffer | undefined;

    if (!passed) {
      diffImage = PNG.sync.write(diff);

      // Ensure directory exists
      const dir = dirname(diffPath);
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
      }

      // Save diff image
      writeFileSync(diffPath, diffImage);
    }

    return {
      passed,
      diffPercentage,
      diffImage
    };
  }

  async assertVisualMatch(
    name: string,
    selector?: string,
    options?: Partial<VisualTestConfig>
  ): Promise<void> {
    const config = { ...this.config, ...options };
    const baselinePath = join('baselines', `${name}.png`);
    const diffPath = join('reports/visual-diffs', `${name}-diff.png`);

    // Capture current screenshot
    const currentScreenshot = await this.captureScreenshot(name, selector);

    // Check if baseline exists
    if (!existsSync(baselinePath)) {
      // Create baseline
      const baselineDir = dirname(baselinePath);
      if (!existsSync(baselineDir)) {
        mkdirSync(baselineDir, { recursive: true });
      }
      writeFileSync(baselinePath, currentScreenshot);
      return;
    }

    // Read baseline
    const baselineScreenshot = readFileSync(baselinePath);

    // Compare screenshots
    const result = await this.compareScreenshots(
      currentScreenshot,
      baselineScreenshot,
      diffPath
    );

    if (!result.passed) {
      // Save current screenshot for review
      const currentPath = join('reports/visual-diffs', `${name}-current.png`);
      writeFileSync(currentPath, currentScreenshot);

      throw new Error(
        `Visual regression detected for ${name}. ` +
        `Diff percentage: ${result.diffPercentage.toFixed(2)}%. ` +
        `Threshold: ${config.tolerance * 100}%. ` +
        `Diff image saved to: ${diffPath}`
      );
    }
  }

  async updateBaseline(name: string, selector?: string): Promise<void> {
    const baselinePath = join('baselines', `${name}.png`);
    const screenshot = await this.captureScreenshot(name, selector);

    const baselineDir = dirname(baselinePath);
    if (!existsSync(baselineDir)) {
      mkdirSync(baselineDir, { recursive: true });
    }

    writeFileSync(baselinePath, screenshot);
  }

  private async hideDynamicElements(): Promise<void> {
    // Hide elements that change frequently
    const dynamicSelectors = [
      '[data-testid="timestamp"]',
      '[data-testid="user-avatar"]',
      '[data-testid="notification-badge"]',
      '.loading-spinner',
      '.toast-notification'
    ];

    for (const selector of dynamicSelectors) {
      try {
        await this.page.locator(selector).evaluate(el => {
          el.style.visibility = 'hidden';
        });
      } catch {
        // Element might not exist, continue
      }
    }
  }

  private async maskElements(): Promise<void> {
    // Mask elements that should be ignored
    for (const selector of this.config.maskSelectors) {
      try {
        await this.page.locator(selector).evaluate(el => {
          el.style.background = 'black';
          el.style.color = 'black';
        });
      } catch {
        // Element might not exist, continue
      }
    }
  }

  async captureComponentScreenshot(
    componentName: string,
    variant: string = 'default'
  ): Promise<Buffer> {
    // Navigate to component storybook or component test page
    await this.page.goto(`${process.env.BASE_URL}/components/${componentName}`);

    // Wait for component to load
    await this.page.waitForSelector(`[data-testid="${componentName}"]`);

    // Capture component screenshot
    return await this.captureScreenshot(
      `${componentName}-${variant}`,
      `[data-testid="${componentName}"]`
    );
  }

  async assertComponentVisualMatch(
    componentName: string,
    variant: string = 'default'
  ): Promise<void> {
    await this.assertVisualMatch(
      `${componentName}-${variant}`,
      `[data-testid="${componentName}"]`
    );
  }
}
```

### 26.3 Visual Test Implementation

#### Complete Visual Test Suite

```typescript
// tests/visual/visual-regression.spec.ts
import { test, expect } from '@playwright/test';
import { VisualTesting } from '@utils/visual/VisualTesting';

test.describe('Visual Regression Testing', () => {
  let visualTesting: VisualTesting;

  test.beforeEach(async ({ page }) => {
    visualTesting = new VisualTesting(page);
  });

  test.describe('Page Level Visual Tests', () => {
    test('homepage should match baseline', async ({ page }) => {
      await page.goto('/');
      await visualTesting.assertVisualMatch('homepage');
    });

    test('login page should match baseline', async ({ page }) => {
      await page.goto('/login');
      await visualTesting.assertVisualMatch('login-page');
    });

    test('dashboard should match baseline', async ({ page }) => {
      // Login first
      await page.goto('/login');
      await page.fill('[data-testid="email"]', 'user@example.com');
      await page.fill('[data-testid="password"]', 'password123');
      await page.click('[data-testid="login-button"]');
      await page.waitForURL('/dashboard');

      await visualTesting.assertVisualMatch('dashboard');
    });

    test('product page should match baseline', async ({ page }) => {
      await page.goto('/products/1');
      await visualTesting.assertVisualMatch('product-page');
    });

    test('checkout page should match baseline', async ({ page }) => {
      // Add item to cart first
      await page.goto('/products/1');
      await page.click('[data-testid="add-to-cart"]');
      await page.goto('/checkout');

      await visualTesting.assertVisualMatch('checkout-page');
    });
  });

  test.describe('Component Level Visual Tests', () => {
    test('button component variants should match baseline', async ({ page }) => {
      await page.goto('/components/button');

      const variants = ['primary', 'secondary', 'danger', 'success'];

      for (const variant of variants) {
        await visualTesting.assertComponentVisualMatch('button', variant);
      }
    });

    test('form components should match baseline', async ({ page }) => {
      await page.goto('/components/form');

      const components = ['input', 'select', 'checkbox', 'radio'];

      for (const component of components) {
        await visualTesting.assertComponentVisualMatch(component);
      }
    });

    test('modal component should match baseline', async ({ page }) => {
      await page.goto('/components/modal');

      // Test closed state
      await visualTesting.assertComponentVisualMatch('modal', 'closed');

      // Test open state
      await page.click('[data-testid="open-modal"]');
      await page.waitForSelector('[data-testid="modal"]');
      await visualTesting.assertComponentVisualMatch('modal', 'open');
    });

    test('navigation component should match baseline', async ({ page }) => {
      await page.goto('/components/navigation');
      await visualTesting.assertComponentVisualMatch('navigation');
    });

    test('card component should match baseline', async ({ page }) => {
      await page.goto('/components/card');
      await visualTesting.assertComponentVisualMatch('card');
    });
  });

  test.describe('Responsive Visual Tests', () => {
    test('homepage should match baseline on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      await visualTesting.assertVisualMatch('homepage-mobile');
    });

    test('homepage should match baseline on tablet', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto('/');
      await visualTesting.assertVisualMatch('homepage-tablet');
    });

    test('homepage should match baseline on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.goto('/');
      await visualTesting.assertVisualMatch('homepage-desktop');
    });
  });

  test.describe('State-based Visual Tests', () => {
    test('form should match baseline in different states', async ({ page }) => {
      await page.goto('/contact');

      // Empty state
      await visualTesting.assertVisualMatch('contact-form-empty');

      // Filled state
      await page.fill('[data-testid="name"]', 'John Doe');
      await page.fill('[data-testid="email"]', 'john@example.com');
      await page.fill('[data-testid="message"]', 'Test message');
      await visualTesting.assertVisualMatch('contact-form-filled');

      // Error state
      await page.fill('[data-testid="email"]', 'invalid-email');
      await page.click('[data-testid="submit"]');
      await page.waitForSelector('.error-message');
      await visualTesting.assertVisualMatch('contact-form-error');
    });

    test('user profile should match baseline in different states', async ({ page }) => {
      // Login first
      await page.goto('/login');
      await page.fill('[data-testid="email"]', 'user@example.com');
      await page.fill('[data-testid="password"]', 'password123');
      await page.click('[data-testid="login-button"]');
      await page.waitForURL('/dashboard');

      await page.goto('/profile');

      // Default state
      await visualTesting.assertVisualMatch('profile-page-default');

      // Edit mode
      await page.click('[data-testid="edit-profile"]');
      await visualTesting.assertVisualMatch('profile-page-edit');

      // Saved state
      await page.fill('[data-testid="name"]', 'Updated Name');
      await page.click('[data-testid="save-profile"]');
      await page.waitForSelector('.success-message');
      await visualTesting.assertVisualMatch('profile-page-saved');
    });
  });

  test.describe('Theme-based Visual Tests', () => {
    test('should match baseline in light theme', async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() => {
        document.documentElement.setAttribute('data-theme', 'light');
      });
      await visualTesting.assertVisualMatch('homepage-light-theme');
    });

    test('should match baseline in dark theme', async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() => {
        document.documentElement.setAttribute('data-theme', 'dark');
      });
      await visualTesting.assertVisualMatch('homepage-dark-theme');
    });
  });

  test.describe('Animation Visual Tests', () => {
    test('should capture screenshots without animations', async ({ page }) => {
      await page.goto('/');

      // Disable animations
      await page.addStyleTag({
        content: `
          *, *::before, *::after {
            animation-duration: 0s !important;
            animation-delay: 0s !important;
            transition-duration: 0s !important;
            transition-delay: 0s !important;
          }
        `
      });

      await visualTesting.assertVisualMatch('homepage-no-animations');
    });
  });

  test.describe('Cross-browser Visual Tests', () => {
    test('should match baseline across browsers', async ({ page }) => {
      await page.goto('/');
      await visualTesting.assertVisualMatch('homepage-cross-browser');
    });
  });
});
```

### 26.4 Visual Testing Configuration

#### Visual Test Configuration

```typescript
// playwright.config.visual.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/visual',
  timeout: 30_000,
  expect: { timeout: 5_000 },

  // Visual testing specific settings
  use: {
    // Disable video for visual tests
    video: 'off',

    // Use consistent viewport
    viewport: { width: 1920, height: 1080 },

    // Disable animations for consistent screenshots
    javaScriptEnabled: true,

    // Use consistent color scheme
    colorScheme: 'light'
  },

  // Visual test projects
  projects: [
    {
      name: 'visual-chromium',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /.*\.visual\.spec\.ts/
    },
    {
      name: 'visual-firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: /.*\.visual\.spec\.ts/
    },
    {
      name: 'visual-webkit',
      use: { ...devices['Desktop Safari'] },
      testMatch: /.*\.visual\.spec\.ts/
    }
  ],

  // Visual testing reporter
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/visual-html' }],
    ['json', { outputFile: 'reports/visual-results.json' }]
  ],

  // Visual testing setup
  globalSetup: require.resolve('./src/support/visual-setup.ts'),
  globalTeardown: require.resolve('./src/support/visual-teardown.ts')
});
```

### 26.5 Visual Testing Utilities

#### Visual Testing Helpers

```typescript
// src/utils/visual/VisualHelpers.ts
import { Page } from '@playwright/test';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

export class VisualHelpers {
  constructor(private page: Page) {}

  async waitForVisualStability(timeout = 5000): Promise<void> {
    await this.page.waitForFunction(() => {
      return new Promise<boolean>((resolve) => {
        let lastChange = Date.now();
        const observer = new MutationObserver(() => {
          lastChange = Date.now();
        });

        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true
        });

        setTimeout(() => {
          observer.disconnect();
          resolve(Date.now() - lastChange > 1000);
        }, timeout);
      });
    });
  }

  async maskDynamicContent(): Promise<void> {
    const selectors = [
      '[data-testid="timestamp"]',
      '[data-testid="user-id"]',
      '[data-testid="session-id"]',
      '.random-content',
      '.dynamic-text'
    ];

    for (const selector of selectors) {
      try {
        await this.page.locator(selector).evaluate(el => {
          el.style.visibility = 'hidden';
        });
      } catch {
        // Element might not exist
      }
    }
  }

  async setConsistentDate(): Promise<void> {
    await this.page.addInitScript(() => {
      // Mock Date to return consistent timestamp
      const mockDate = new Date('2024-01-01T12:00:00Z');
      Date.now = () => mockDate.getTime();
    });
  }

  async disableAnimations(): Promise<void> {
    await this.page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
          animation-duration: 0s !important;
          transition-duration: 0s !important;
        }
      `
    });
  }

  async setConsistentFonts(): Promise<void> {
    await this.page.addStyleTag({
      content: `
        * {
          font-family: Arial, sans-serif !important;
        }
      `
    });
  }

  async generateVisualReport(testName: string, results: any[]): Promise<void> {
    const report = {
      testName,
      timestamp: new Date().toISOString(),
      totalTests: results.length,
      passed: results.filter(r => r.passed).length,
      failed: results.filter(r => !r.passed).length,
      results
    };

    const reportPath = join('reports', 'visual', `${testName}-report.json`);
    writeFileSync(reportPath, JSON.stringify(report, null, 2));
  }
}
```

### Part IX: Production Deployment

29. [Environment Management](#29-environment-management)
30. [Monitoring & Alerting](#30-monitoring--alerting)
31. [Troubleshooting & Debugging](#31-troubleshooting--debugging)

### Appendices

- [A. Complete Configuration Files](#appendix-a-complete-configuration-files)
- [B. Troubleshooting Guide](#appendix-b-troubleshooting-guide)
- [C. Best Practices Checklist](#appendix-c-best-practices-checklist)
- [D. Reference Materials](#appendix-d-reference-materials)

---

## Appendix A: Complete Configuration Files

### A.1 Complete Playwright Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import path from 'path';

export default defineConfig({
  // Test discovery
  testDir: './tests',
  testMatch: /.*\.(spec|test)\.(js|ts)/,

  // Global timeouts
  timeout: 30_000,
  expect: { 
    timeout: 5_000,
    toMatchSnapshot: { threshold: 0.2 }
  },

  // Parallel execution
  fullyParallel: true,
  workers: process.env.CI ? 8 : undefined,
  retries: process.env.CI ? 2 : 0,

  // Reporter configuration
  reporter: [
    ['list'],
    ['html', { 
      outputFolder: 'reports/html',
      open: 'never'
    }],
    ['allure-playwright', {
      outputFolder: 'reports/allure-results',
      detail: true,
      suiteTitle: false
    }],
    ['junit', {
      outputFile: 'reports/junit.xml'
    }],
    ['json', {
      outputFile: 'reports/test-results.json'
    }]
  ],

  // Global test setup
  use: {
    // Base configuration
    baseURL: process.env.BASE_URL || 'https://example.com',
    headless: process.env.HEADLESS !== 'false',
    viewport: { width: 1920, height: 1080 },

    // Media handling
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',

    // Performance
    launchOptions: {
      slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0
    },

    // Network
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9'
    },

    // Browser context
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'America/New_York'
  },

  // Browser projects
  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--disable-dev-shm-usage'
          ]
        }
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        firefoxUserPrefs: {
          'dom.webdriver.enabled': false,
          'network.http.connection-timeout': 30000
        }
      },
    },
    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        userAgent: 'Custom WebKit User Agent'
      },
    },

    // Mobile browsers
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
    },

    // Tablet browsers
    {
      name: 'tablet',
      use: { ...devices['iPad Pro'] },
    },

    // Performance testing
    {
      name: 'performance',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--disable-gpu', '--disable-dev-shm-usage']
        }
      },
      testMatch: /.*\.performance\.spec\.ts/
    },

    // Visual testing
    {
      name: 'visual',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 }
      },
      testMatch: /.*\.visual\.spec\.ts/
    }
  ],

  // Global setup and teardown
  globalSetup: require.resolve('./src/support/global-setup.ts'),
  globalTeardown: require.resolve('./src/support/global-teardown.ts'),

  // Web server for component testing
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },

  // Path mapping
  pathMapping: {
    '@': path.join(__dirname, 'src'),
    '@pages': path.join(__dirname, 'src/pages'),
    '@utils': path.join(__dirname, 'src/utils'),
    '@support': path.join(__dirname, 'src/support'),
  }
});
```

### A.2 TypeScript Configuration

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022", "DOM"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "types": ["node", "@playwright/test"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@pages/*": ["src/pages/*"],
      "@utils/*": ["src/utils/*"],
      "@support/*": ["src/support/*"],
      "@config/*": ["src/config/*"],
      "@api/*": ["src/api/*"]
    },
    "allowSyntheticDefaultImports": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "noImplicitAny": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noUncheckedIndexedAccess": true
  },
  "include": [
    "src/**/*",
    "tests/**/*",
    "features/**/*",
    "support/**/*",
    "playwright.config.ts",
    "bdd.config.ts"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "reports",
    "coverage",
    "*.d.ts"
  ]
}
```

### A.3 Package.json Configuration

```json
// package.json
{
  "name": "playwright-typescript-framework",
  "version": "1.0.0",
  "description": "Complete Playwright + TypeScript automation framework with CI/CD",
  "main": "index.js",
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:ui": "playwright test --ui",
    "test:smoke": "playwright test --grep @smoke",
    "test:regression": "playwright test --grep @regression",
    "test:e2e": "playwright test --grep @e2e",
    "test:api": "playwright test --grep @api",
    "test:performance": "playwright test --config=playwright.config.performance.ts",
    "test:visual": "playwright test --config=playwright.config.visual.ts",
    "test:bdd": "playwright-bdd",
    "test:all": "npm run test && npm run test:performance && npm run test:visual",
    "lint": "eslint . --ext .ts,.js",
    "lint:fix": "eslint . --ext .ts,.js --fix",
    "format": "prettier --write \"**/*.{ts,js,json,md}\"",
    "format:check": "prettier --check \"**/*.{ts,js,json,md}\"",
    "type-check": "tsc --noEmit",
    "build": "tsc",
    "clean": "rimraf dist reports coverage",
    "install:browsers": "playwright install",
    "install:browsers-deps": "playwright install --with-deps",
    "codegen": "playwright codegen",
    "show-report": "playwright show-report",
    "allure:generate": "allure generate reports/allure-results --clean -o reports/allure-report",
    "allure:open": "allure open reports/allure-report",
    "allure:serve": "allure serve reports/allure-results",
    "report:coverage": "npm run test -- --reporter=html",
    "report:junit": "npm run test -- --reporter=junit",
    "report:json": "npm run test -- --reporter=json",
    "ci:setup": "npm ci && npm run install:browsers-deps",
    "ci:test": "npm run test:all",
    "ci:report": "npm run allure:generate",
    "docker:build": "docker build -t playwright-tests .",
    "docker:run": "docker run --rm playwright-tests",
    "docker:test": "docker-compose up --abort-on-container-exit"
  },
  "keywords": [
    "playwright",
    "typescript",
    "automation",
    "testing",
    "e2e",
    "bdd",
    "ci-cd"
  ],
  "author": "Your Name",
  "license": "MIT",
  "devDependencies": {
    "@playwright/test": "^1.40.0",
    "@types/node": "^20.0.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "allure-commandline": "^2.24.0",
    "allure-playwright": "^2.11.0",
    "eslint": "^8.0.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-plugin-prettier": "^5.0.0",
    "prettier": "^3.0.0",
    "rimraf": "^5.0.0",
    "typescript": "^5.0.0"
  },
  "dependencies": {
    "@cucumber/cucumber": "^10.0.0",
    "playwright-bdd": "^1.0.0",
    "dotenv": "^16.0.0",
    "pixelmatch": "^5.3.0",
    "pngjs": "^7.0.0",
    "lighthouse": "^11.0.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  },
  "browserslist": [
    "> 1%",
    "last 2 versions",
    "not dead"
  ]
}
```

### A.4 ESLint Configuration

```json
// .eslintrc.json
{
  "env": {
    "browser": true,
    "es2022": true,
    "node": true
  },
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module",
    "project": "./tsconfig.json"
  },
  "plugins": ["@typescript-eslint", "prettier"],
  "rules": {
    "prettier/prettier": "error",
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-non-null-assertion": "warn",
    "@typescript-eslint/prefer-const": "error",
    "@typescript-eslint/no-var-requires": "error",
    "no-console": "warn",
    "no-debugger": "error",
    "prefer-const": "error",
    "no-var": "error"
  },
  "overrides": [
    {
      "files": ["tests/**/*.ts", "src/**/*.ts"],
      "rules": {
        "@typescript-eslint/no-explicit-any": "off",
        "no-console": "off"
      }
    }
  ]
}
```

### A.5 Prettier Configuration

```json
// .prettierrc.json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "bracketSameLine": false,
  "arrowParens": "avoid",
  "endOfLine": "lf",
  "quoteProps": "as-needed",
  "jsxSingleQuote": false,
  "proseWrap": "preserve"
}
```

## Appendix B: Troubleshooting Guide

### B.1 Common Issues and Solutions

#### Browser Installation Issues

```bash
# Issue: Browsers not installing properly
# Solution: Install with dependencies
npx playwright install --with-deps

# Issue: Permission denied on Linux
# Solution: Use sudo or fix permissions
sudo npx playwright install --with-deps

# Issue: WebKit not working on Linux
# Solution: Install additional dependencies
sudo apt-get install -y \
  libwoff1 \
  libopus0 \
  libwebp7 \
  libwebpdemux2 \
  libenchant1c2a \
  libgudev-1.0-0 \
  libsecret-1-0 \
  libhyphen0 \
  libgdk-pixbuf2.0-0 \
  libegl1-mesa \
  libxcomposite1 \
  libatspi2.0-0 \
  libatk-bridge2.0-0 \
  libepoxy0 \
  libgtk-3-0 \
  libharfbuzz-icu0
```

#### Network Issues

```typescript
// Issue: Tests failing due to network timeouts
// Solution: Increase timeouts and add retry logic
export default defineConfig({
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    // Add network timeout
    navigationTimeout: 30000,
    actionTimeout: 10000,
  }
});

// Issue: SSL certificate errors
// Solution: Ignore HTTPS errors
export default defineConfig({
  use: {
    ignoreHTTPSErrors: true,
  }
});

// Issue: Slow network in CI
// Solution: Add network idle wait
await page.waitForLoadState('networkidle');
```

#### Locator Issues

```typescript
// Issue: Element not found
// Solution: Use more robust locators
// ❌ Bad
await page.locator('.button').click();

// ✅ Good
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByTestId('submit-button').click();

// Issue: Element not visible
// Solution: Wait for visibility
await page.getByTestId('button').waitFor({ state: 'visible' });
await expect(page.getByTestId('button')).toBeVisible();

// Issue: Element not clickable
// Solution: Wait for actionability
await page.getByTestId('button').waitFor({ state: 'attached' });
await page.getByTestId('button').click({ force: true });
```

#### Timing Issues

```typescript
// Issue: Race conditions
// Solution: Use proper waits
// ❌ Bad
await page.click('button');
await page.waitForTimeout(2000);

// ✅ Good
await page.click('button');
await page.waitForURL('**/success');
await expect(page.getByText('Success')).toBeVisible();

// Issue: Flaky tests
// Solution: Add retry logic
test('flaky test', async ({ page }) => {
  await expect(async () => {
    await page.goto('/page');
    await expect(page.getByTestId('element')).toBeVisible();
  }).toPass({ timeout: 10000 });
});
```

#### CI/CD Issues

```yaml
# Issue: Tests failing in CI
# Solution: Add proper setup
# .github/workflows/test.yml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test
      - uses: actions/upload-artifact@v3
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

### B.2 Debugging Techniques

#### Debug Mode

```bash
# Run tests in debug mode
npx playwright test --debug

# Run specific test in debug mode
npx playwright test test.spec.ts --debug

# Run with headed browser
npx playwright test --headed

# Run with slow motion
npx playwright test --headed --project=chromium
```

#### Trace Viewer

```typescript
// Enable trace for debugging
export default defineConfig({
  use: {
    trace: 'on-first-retry', // or 'on' for all tests
  }
});

// View trace
npx playwright show-trace trace.zip
```

#### Screenshot Debugging

```typescript
// Take screenshots on failure
test('debug test', async ({ page }) => {
  await page.goto('/page');

  // Take screenshot for debugging
  await page.screenshot({ path: 'debug-screenshot.png' });

  // Take screenshot of specific element
  await page.locator('.element').screenshot({ path: 'element.png' });
});
```

#### Console Debugging

```typescript
// Add console logging
test('debug with console', async ({ page }) => {
  // Listen to console messages
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));

  // Listen to page errors
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

  // Listen to network requests
  page.on('request', request => console.log('REQUEST:', request.url()));
  page.on('response', response => console.log('RESPONSE:', response.url(), response.status()));
});
```

### B.3 Performance Issues

#### Memory Leaks

```typescript
// Check for memory leaks
test('memory leak test', async ({ page }) => {
  const initialMemory = await page.evaluate(() => {
    return performance.memory?.usedJSHeapSize || 0;
  });

  // Perform actions
  for (let i = 0; i < 10; i++) {
    await page.goto('/page');
    await page.waitForLoadState('networkidle');
  }

  const finalMemory = await page.evaluate(() => {
    return performance.memory?.usedJSHeapSize || 0;
  });

  const memoryIncrease = finalMemory - initialMemory;
  expect(memoryIncrease).toBeLessThan(50 * 1024 * 1024); // 50MB
});
```

#### Slow Tests

```typescript
// Optimize test performance
export default defineConfig({
  use: {
    // Disable unnecessary features
    javaScriptEnabled: true,
    bypassCSP: true,

    // Optimize viewport
    viewport: { width: 1920, height: 1080 },

    // Disable images for faster loading
    extraHTTPHeaders: {
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
    }
  }
});

// Use parallel execution
export default defineConfig({
  fullyParallel: true,
  workers: process.env.CI ? 8 : undefined,
});
```

### B.4 Visual Testing Issues

#### Baseline Management

```bash
# Update baselines
npx playwright test --update-snapshots

# Update specific test baselines
npx playwright test test.spec.ts --update-snapshots

# Clean baselines
rm -rf baselines/
```

#### Visual Regression Debugging

```typescript
// Debug visual differences
test('debug visual test', async ({ page }) => {
  await page.goto('/page');

  // Take screenshots for comparison
  await page.screenshot({ path: 'current.png' });

  // Compare with baseline
  const baseline = readFileSync('baselines/page.png');
  const current = await page.screenshot();

  // Generate diff
  const diff = pixelmatch(current, baseline, null, 1920, 1080, { threshold: 0.1 });
  console.log('Diff pixels:', diff);
});
```

### B.5 API Testing Issues

#### Authentication Issues

```typescript
// Handle authentication in API tests
test('authenticated API test', async ({ request }) => {
  // Get auth token
  const authResponse = await request.post('/api/auth/login', {
    data: {
      username: process.env.API_USER,
      password: process.env.API_PASS
    }
  });

  const token = await authResponse.json().then(data => data.token);

  // Use token in subsequent requests
  const response = await request.get('/api/protected', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  expect(response).toBeOK();
});
```

#### Rate Limiting

```typescript
// Handle rate limiting
test('rate limited API test', async ({ request }) => {
  const responses = [];

  for (let i = 0; i < 10; i++) {
    const response = await request.get('/api/data');
    responses.push(response);

    // Add delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  // Check for rate limit responses
  const rateLimited = responses.filter(r => r.status() === 429);
  expect(rateLimited.length).toBeLessThan(3);
});
```

## Appendix C: Best Practices Checklist

### C.1 Test Design Best Practices

#### ✅ Do's

- [ ] Use descriptive test names
- [ ] Follow AAA pattern (Arrange, Act, Assert)
- [ ] Keep tests independent
- [ ] Use data-driven tests for multiple scenarios
- [ ] Implement proper cleanup in afterEach/afterAll
- [ ] Use meaningful assertions
- [ ] Handle async operations properly
- [ ] Use page objects for maintainability
- [ ] Implement proper error handling
- [ ] Use environment-specific configurations

#### ❌ Don'ts

- [ ] Don't use hardcoded waits
- [ ] Don't rely on brittle selectors
- [ ] Don't test multiple things in one test
- [ ] Don't ignore test failures
- [ ] Don't use production data in tests
- [ ] Don't skip proper setup/teardown
- [ ] Don't use magic numbers
- [ ] Don't test implementation details
- [ ] Don't make tests dependent on each other
- [ ] Don't ignore performance implications

### C.2 Code Quality Checklist

#### TypeScript Best Practices

- [ ] Use strict TypeScript configuration
- [ ] Define proper interfaces and types
- [ ] Use generics for reusable components
- [ ] Implement proper error handling
- [ ] Use async/await consistently
- [ ] Avoid any type usage
- [ ] Use proper module imports/exports
- [ ] Implement proper logging
- [ ] Use constants for magic values
- [ ] Follow naming conventions

#### Playwright Best Practices

- [ ] Use recommended locators (getByRole, getByTestId)
- [ ] Implement proper waiting strategies
- [ ] Use auto-waiting features
- [ ] Handle multiple windows/tabs properly
- [ ] Implement proper network mocking
- [ ] Use storage state for authentication
- [ ] Implement proper screenshot/video capture
- [ ] Use trace viewer for debugging
- [ ] Implement proper retry logic
- [ ] Use proper test isolation

### C.3 CI/CD Best Practices

#### Pipeline Configuration

- [ ] Use declarative pipeline syntax
- [ ] Implement proper error handling
- [ ] Use parallel execution where possible
- [ ] Implement proper artifact management
- [ ] Use environment-specific configurations
- [ ] Implement proper notification systems
- [ ] Use proper security practices
- [ ] Implement proper logging
- [ ] Use proper resource management
- [ ] Implement proper rollback strategies

#### Security Best Practices

- [ ] Use secrets management
- [ ] Implement proper access controls
- [ ] Use secure communication protocols
- [ ] Implement proper audit logging
- [ ] Use least privilege principle
- [ ] Implement proper input validation
- [ ] Use secure coding practices
- [ ] Implement proper error handling
- [ ] Use secure configuration management
- [ ] Implement proper monitoring

### C.4 Performance Best Practices

#### Test Performance

- [ ] Use parallel test execution
- [ ] Implement proper test sharding
- [ ] Use efficient selectors
- [ ] Minimize network requests
- [ ] Use proper caching strategies
- [ ] Implement proper resource cleanup
- [ ] Use efficient data management
- [ ] Implement proper timeout strategies
- [ ] Use proper browser management
- [ ] Implement proper memory management

#### Application Performance

- [ ] Monitor Core Web Vitals
- [ ] Implement proper caching
- [ ] Use efficient data structures
- [ ] Implement proper lazy loading
- [ ] Use efficient algorithms
- [ ] Implement proper resource optimization
- [ ] Use efficient database queries
- [ ] Implement proper CDN usage
- [ ] Use efficient image optimization
- [ ] Implement proper monitoring

## Appendix D: Reference Materials

### D.1 Useful Commands

#### Playwright Commands

```bash
# Install Playwright
npm init playwright@latest

# Install browsers
npx playwright install
npx playwright install --with-deps

# Run tests
npx playwright test
npx playwright test --headed
npx playwright test --debug
npx playwright test --ui

# Generate code
npx playwright codegen
npx playwright codegen --target=typescript

# Show reports
npx playwright show-report
npx playwright show-trace trace.zip

# Update snapshots
npx playwright test --update-snapshots

# Install specific browsers
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

#### Development Commands

```bash
# Type checking
npx tsc --noEmit

# Linting
npm run lint
npm run lint:fix

# Formatting
npm run format
npm run format:check

# Testing
npm run test
npm run test:smoke
npm run test:regression

# Reporting
npm run allure:generate
npm run allure:open
npm run report:coverage
```

### D.2 Environment Variables

#### Required Environment Variables

```bash
# Application URLs
BASE_URL=https://example.com
API_URL=https://api.example.com

# Test credentials
ADMIN_USER=admin@example.com
ADMIN_PASS=admin123
USER_USER=user@example.com
USER_PASS=user123

# CI/CD flags
CI=true
NODE_ENV=test

# Test configuration
TEST_TIMEOUT=30000
RETRY_COUNT=2
WORKERS=8

# Browser configuration
HEADLESS=true
SLOW_MO=0

# Report paths
ALLURE_RESULTS=reports/allure-results
ALLURE_REPORT=reports/allure-report
HTML_REPORT=reports/html
JUNIT_REPORT=reports/junit.xml
```

### D.3 Useful Links

#### Documentation

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Cucumber Documentation](https://cucumber.io/docs/)
- [Allure Documentation](https://docs.qameta.io/allure/)
- [Jenkins Documentation](https://www.jenkins.io/doc/)

#### Tools and Libraries

- [Playwright Test](https://playwright.dev/docs/test)
- [Playwright BDD](https://github.com/cucumber/playwright-bdd)
- [Allure Playwright](https://github.com/allure-framework/allure-js/tree/master/packages/allure-playwright)
- [TypeScript ESLint](https://typescript-eslint.io/)
- [Prettier](https://prettier.io/)

#### Best Practices

- [Testing Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Visual Testing](https://playwright.dev/docs/test-screenshots)
- [API Testing](https://playwright.dev/docs/api-testing)
- [Mobile Testing](https://playwright.dev/docs/mobile)

### D.4 Troubleshooting Quick Reference

#### Common Error Messages

```
Error: browserType.launch: Failed to launch browser
Solution: Install browsers with --with-deps flag

Error: page.goto: net::ERR_CONNECTION_REFUSED
Solution: Check if application is running and BASE_URL is correct

Error: locator.click: Target closed
Solution: Check if page was closed or navigated away

Error: expect.toBeVisible: Timeout 5000ms exceeded
Solution: Increase timeout or check if element is actually visible

Error: page.screenshot: Screenshot timeout
Solution: Wait for page to be stable before taking screenshot
```

#### Debug Commands

```bash
# Debug browser installation
npx playwright install --dry-run

# Debug test execution
npx playwright test --debug

# Debug specific test
npx playwright test test.spec.ts --debug

# Show browser logs
npx playwright test --headed --project=chromium

# Generate trace
npx playwright test --trace on

# Show trace
npx playwright show-trace trace.zip
```

---

## 🎯 How to Use This Book

### Target Audience

- **SDETs & QA Engineers**: Building production-grade test automation frameworks
- **Developers**: Integrating E2E testing into CI/CD pipelines
- **DevOps Engineers**: Setting up cross-platform test execution
- **Test Leads**: Architecting scalable test automation solutions

### What You'll Build

A complete TypeScript + Playwright framework that runs **in parallel** across:

- **3 Browsers**: Chromium/Chrome, Firefox, WebKit
- **3 Platforms**: Linux, Windows, macOS
- **BDD Support**: Cucumber integration with Gherkin syntax
- **Advanced Reporting**: Allure with custom steps and attachments
- **CI/CD Integration**: Jenkins with cross-platform matrix execution
- **Page Object Model**: Clean, maintainable test architecture

### Learning Path

```
TypeScript Basics → Playwright Fundamentals → POM Design → BDD Integration → 
Test Framework → Reporting → CI/CD → Advanced Topics → Production Deployment
```

### Repository Structure

```
├── src/
│   ├── pages/           # Page Object Models
│   ├── utils/           # Utility functions
│   ├── api/             # API clients
│   └── support/         # Test support files
├── tests/
│   ├── specs/           # Playwright Test specs
│   ├── fixtures/        # Test fixtures
│   └── data/            # Test data files
├── features/            # Cucumber BDD features
├── reports/             # Allure reports
├── config/              # Configuration files
└── scripts/             # Build and deployment scripts
```

### Prerequisites

- Node.js 18+ and npm
- Basic JavaScript/TypeScript knowledge
- Familiarity with Git and command line
- Jenkins server with cross-platform agents (optional for local development)

---

# Part I — TypeScript Core Fundamentals (Crash Course for Test Engineers)

## 1. TypeScript Essentials

### 1.1 Why TypeScript for Test Automation?

TypeScript provides several critical advantages for test automation:

#### Type Safety Benefits

```typescript
// ❌ JavaScript - Runtime errors
const locator = page.locator('.button');
await locator.click(); // Might fail if element doesn't exist

// ✅ TypeScript - Compile-time safety
const locator: Locator = page.getByRole('button', { name: 'Submit' });
await locator.click(); // TypeScript ensures proper Locator type
```

#### Enhanced IDE Support

- **Intellisense**: Auto-completion for Playwright APIs
- **Refactoring**: Safe renaming of methods and properties
- **Error Detection**: Catch issues before runtime

#### Interface-Driven Development

```typescript
interface TestUser {
  username: string;
  password: string;
  role: 'admin' | 'user' | 'guest';
  permissions?: string[];
}

interface PageObject {
  goto(): Promise<void>;
  waitForLoad(): Promise<void>;
}
```

### 1.2 TypeScript Setup for Test Automation

#### Initial Setup

```bash
# Create new project
mkdir playwright-typescript-framework
cd playwright-typescript-framework
npm init -y

# Install TypeScript and Playwright
npm i -D typescript ts-node @types/node @playwright/test
npx tsc --init
```

#### Enhanced `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022", "DOM"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "types": ["node", "@playwright/test"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@pages/*": ["src/pages/*"],
      "@utils/*": ["src/utils/*"],
      "@support/*": ["src/support/*"]
    }
  },
  "include": [
    "src/**/*",
    "tests/**/*",
    "features/**/*",
    "support/**/*"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "reports"
  ]
}
```

### 1.3 Advanced TypeScript Types for Testing

#### Union Types and Literal Types

```typescript
type BrowserName = 'chromium' | 'firefox' | 'webkit';
type TestEnvironment = 'dev' | 'qa' | 'staging' | 'prod';
type TestStatus = 'passed' | 'failed' | 'skipped' | 'flaky';

interface TestConfig {
  browser: BrowserName;
  environment: TestEnvironment;
  headless: boolean;
  slowMo?: number;
}
```

#### Generic Types for Reusable Components

```typescript
interface ApiResponse<T> {
  status: number;
  data: T;
  message?: string;
}

interface TestData<T> {
  input: T;
  expected: T;
  description: string;
}

// Usage
type UserData = TestData<{ username: string; password: string }>;
type ProductData = TestData<{ name: string; price: number }>;
```

#### Utility Types

```typescript
// Make all properties optional
type PartialUser = Partial<TestUser>;

// Make specific properties required
type RequiredCredentials = Required<Pick<TestUser, 'username' | 'password'>>;

// Extract return type of async function
type LoginResult = Awaited<ReturnType<typeof loginUser>>;
```

### 1.4 Enums and Constants

```typescript
enum TestPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

enum BrowserViewport {
  DESKTOP = { width: 1920, height: 1080 },
  TABLET = { width: 768, height: 1024 },
  MOBILE = { width: 375, height: 667 }
}

const TEST_TIMEOUTS = {
  SHORT: 5000,
  MEDIUM: 15000,
  LONG: 30000,
  VERY_LONG: 60000
} as const;
```

### 1.5 Functions and Error Handling

#### Typed Function Signatures

```typescript
type RetryConfig = {
  attempts: number;
  delay: number;
  backoff: 'linear' | 'exponential';
};

async function retry<T>(
  fn: () => Promise<T>,
  config: RetryConfig = { attempts: 3, delay: 1000, backoff: 'exponential' }
): Promise<T> {
  let lastError: Error;

  for (let i = 0; i < config.attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < config.attempts - 1) {
        const delay = config.backoff === 'exponential' 
          ? config.delay * Math.pow(2, i) 
          : config.delay;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError!;
}
```

#### Custom Error Classes

```typescript
class TestAutomationError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly context?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'TestAutomationError';
  }
}

class ElementNotFoundError extends TestAutomationError {
  constructor(selector: string, context?: Record<string, unknown>) {
    super(`Element not found: ${selector}`, 'ELEMENT_NOT_FOUND', context);
    this.name = 'ElementNotFoundError';
  }
}
```

### 1.6 Modules and Barrel Exports

#### Barrel File Pattern

```typescript
// src/pages/index.ts
export { BasePage } from './BasePage';
export { LoginPage } from './LoginPage';
export { DashboardPage } from './DashboardPage';
export { ProductPage } from './ProductPage';

// src/utils/index.ts
export { ApiClient } from './ApiClient';
export { TestDataGenerator } from './TestDataGenerator';
export { Logger } from './Logger';
```

#### Path Aliases Usage

```typescript
// Clean imports using path aliases
import { LoginPage } from '@pages/LoginPage';
import { ApiClient } from '@utils/ApiClient';
import { TestDataGenerator } from '@utils/TestDataGenerator';
```

### 1.7 OOP Patterns for Page Objects

#### Abstract Base Classes

```typescript
import { Page, Locator, expect, type Expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  // Common locator methods
  protected byTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  protected byRole(role: string, options?: { name?: string | RegExp }): Locator {
    return this.page.getByRole(role, options);
  }

  protected byLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  // Common actions
  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  // Common assertions
  async assertToast(message: string): Promise<void> {
    await expect(this.page.getByRole('status')).toContainText(message);
  }

  async assertUrlContains(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  // Common utilities
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  async waitForElement(selector: string, timeout = 5000): Promise<void> {
    await this.page.locator(selector).waitFor({ timeout });
  }
}
```

## 2. Advanced TypeScript for Test Automation

### 2.1 Generic Page Objects

```typescript
interface PageConfig {
  url: string;
  title: string;
  selectors: Record<string, string>;
}

export abstract class GenericPage<T extends PageConfig> {
  constructor(
    protected readonly page: Page,
    protected readonly config: T
  ) {}

  async navigate(): Promise<void> {
    await this.page.goto(this.config.url);
    await expect(this.page).toHaveTitle(this.config.title);
  }

  getSelector(key: keyof T['selectors']): string {
    return this.config.selectors[key];
  }
}
```

### 2.2 Decorators for Test Metadata

```typescript
// Custom decorator for test metadata
function TestMetadata(metadata: { 
  priority: TestPriority; 
  tags: string[]; 
  description: string; 
}) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    descriptor.value.metadata = metadata;
    return descriptor;
  };
}

// Usage
class LoginTests {
  @TestMetadata({
    priority: TestPriority.HIGH,
    tags: ['smoke', 'login'],
    description: 'Verify user can login with valid credentials'
  })
  async testValidLogin() {
    // Test implementation
  }
}
```

### 2.3 Type Guards and Assertions

```typescript
// Type guards for test data validation
function isValidUser(user: unknown): user is TestUser {
  return (
    typeof user === 'object' &&
    user !== null &&
    'username' in user &&
    'password' in user &&
    typeof (user as any).username === 'string' &&
    typeof (user as any).password === 'string'
  );
}

// Usage in tests
function processUserData(data: unknown): TestUser {
  if (!isValidUser(data)) {
    throw new TestAutomationError('Invalid user data format', 'INVALID_DATA');
  }
  return data;
}
```

---

# Part II — Playwright Deep Dive (No Hand‑Waving)

## 3. Playwright Architecture & Installation

### 3.1 Playwright Architecture Deep Dive

#### Core Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Playwright Test Runner                           │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐ │
│  │   Worker 1  │    │   Worker 2  │    │   Worker 3  │    │   Worker N  │ │
│  │             │    │             │    │             │    │             │ │
│  │ ┌─────────┐ │    │ ┌─────────┐ │    │ ┌─────────┐ │    │ ┌─────────┐ │ │
│  │ │ Browser │ │    │ │ Browser │ │    │ │ Browser │ │    │ │ Browser │ │ │
│  │ │ Context │ │    │ │ Context │ │    │ │ Context │ │    │ │ Context │ │ │
│  │ │  Page   │ │    │ │  Page   │ │    │ │  Page   │ │    │ │  Page   │ │ │
│  │ └─────────┘ │    │ └─────────┘ │    │ └─────────┘ │    │ └─────────┘ │ │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Browser Engine Layer                                │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                    │
│  │  Chromium   │    │   Firefox   │    │   WebKit    │                    │
│  │   Engine    │    │   Engine    │    │   Engine    │                    │
│  └─────────────┘    └─────────────┘    └─────────────┘                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Component Interaction Flow

```
Test Execution Flow:
1. Test Runner → Spawns Workers (parallel processes)
2. Worker → Launches Browser Instance
3. Browser → Creates Context (isolated session)
4. Context → Creates Page (tab/window)
5. Page → Interacts with DOM via Locators
6. Locator → Finds and manipulates elements
```

### 3.2 Installation & Setup

#### Complete Installation Guide

```bash
# 1. Create project directory
mkdir playwright-typescript-framework
cd playwright-typescript-framework

# 2. Initialize npm project
npm init -y

# 3. Install Playwright and TypeScript
npm i -D @playwright/test typescript ts-node @types/node

# 4. Install Playwright browsers
npx playwright install --with-deps

# 5. Initialize Playwright configuration
npx playwright init

# 6. Generate initial test
npx playwright codegen https://example.com
```

#### Post-Installation Verification

```bash
# Verify installation
npx playwright --version

# List installed browsers
npx playwright install --help

# Run sample test
npx playwright test --headed
```

### 3.3 Browser Engine Comparison

| Engine       | Browser     | Use Case              | Performance | Compatibility |
| ------------ | ----------- | --------------------- | ----------- | ------------- |
| **Chromium** | Chrome/Edge | Modern web apps       | Fastest     | Excellent     |
| **Firefox**  | Firefox     | Cross-browser testing | Good        | Very good     |
| **WebKit**   | Safari      | Apple ecosystem       | Good        | Good          |

#### Browser-Specific Considerations

```typescript
// Browser-specific configurations
const browserConfigs = {
  chromium: {
    args: ['--disable-web-security', '--disable-features=VizDisplayCompositor'],
    ignoreDefaultArgs: ['--disable-extensions']
  },
  firefox: {
    firefoxUserPrefs: {
      'dom.webdriver.enabled': false,
      'network.http.connection-timeout': 30000
    }
  },
  webkit: {
    userAgent: 'Custom WebKit User Agent'
  }
};
```

## 4. Configuration & Environment Setup

### 4.1 Advanced Playwright Configuration

#### Complete `playwright.config.ts`

```typescript
import { defineConfig, devices } from '@playwright/test';
import path from 'path';

export default defineConfig({
  // Test discovery
  testDir: './tests',
  testMatch: /.*\.spec\.ts/,

  // Global timeouts
  timeout: 30_000,
  expect: { 
    timeout: 5_000,
    toMatchSnapshot: { threshold: 0.2 }
  },

  // Parallel execution
  fullyParallel: true,
  workers: process.env.CI ? 8 : undefined,
  retries: process.env.CI ? 2 : 0,

  // Reporter configuration
  reporter: [
    ['list'],
    ['html', { 
      outputFolder: 'reports/html',
      open: 'never'
    }],
    ['allure-playwright', {
      outputFolder: 'reports/allure-results',
      detail: true,
      suiteTitle: false
    }],
    ['junit', {
      outputFile: 'reports/junit.xml'
    }]
  ],

  // Global test setup
  use: {
    // Base configuration
    baseURL: process.env.BASE_URL || 'https://example.com',
    headless: process.env.HEADLESS !== 'false',
    viewport: { width: 1920, height: 1080 },

    // Media handling
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',

    // Performance
    launchOptions: {
      slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0
    },

    // Network
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9'
    }
  },

  // Browser projects
  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        ...browserConfigs.chromium
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        ...browserConfigs.firefox
      },
    },
    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        ...browserConfigs.webkit
      },
    },

    // Mobile browsers
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
    },

    // Tablet browsers
    {
      name: 'tablet',
      use: { ...devices['iPad Pro'] },
    }
  ],

  // Global setup and teardown
  globalSetup: require.resolve('./src/support/global-setup.ts'),
  globalTeardown: require.resolve('./src/support/global-teardown.ts'),

  // Web server for component testing
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },

  // Path mapping
  pathMapping: {
    '@': path.join(__dirname, 'src'),
    '@pages': path.join(__dirname, 'src/pages'),
    '@utils': path.join(__dirname, 'src/utils'),
    '@support': path.join(__dirname, 'src/support'),
  }
});
```

### 4.2 Environment Management

#### Environment Configuration Strategy

```typescript
// src/config/environments.ts
export interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  apiUrl: string;
  credentials: {
    admin: { username: string; password: string };
    user: { username: string; password: string };
    guest: { username: string; password: string };
  };
  timeouts: {
    short: number;
    medium: number;
    long: number;
  };
  features: {
    payment: boolean;
    analytics: boolean;
    notifications: boolean;
  };
}

export const environments: Record<string, EnvironmentConfig> = {
  dev: {
    name: 'Development',
    baseUrl: 'https://dev.example.com',
    apiUrl: 'https://api.dev.example.com',
    credentials: {
      admin: { username: 'admin@dev.com', password: 'admin123' },
      user: { username: 'user@dev.com', password: 'user123' },
      guest: { username: 'guest@dev.com', password: 'guest123' }
    },
    timeouts: { short: 5000, medium: 15000, long: 30000 },
    features: { payment: false, analytics: true, notifications: false }
  },
  qa: {
    name: 'QA',
    baseUrl: 'https://qa.example.com',
    apiUrl: 'https://api.qa.example.com',
    credentials: {
      admin: { username: 'admin@qa.com', password: 'admin456' },
      user: { username: 'user@qa.com', password: 'user456' },
      guest: { username: 'guest@qa.com', password: 'guest456' }
    },
    timeouts: { short: 5000, medium: 15000, long: 30000 },
    features: { payment: true, analytics: true, notifications: true }
  },
  staging: {
    name: 'Staging',
    baseUrl: 'https://staging.example.com',
    apiUrl: 'https://api.staging.example.com',
    credentials: {
      admin: { username: 'admin@staging.com', password: 'admin789' },
      user: { username: 'user@staging.com', password: 'user789' },
      guest: { username: 'guest@staging.com', password: 'guest789' }
    },
    timeouts: { short: 5000, medium: 15000, long: 30000 },
    features: { payment: true, analytics: true, notifications: true }
  },
  prod: {
    name: 'Production',
    baseUrl: 'https://example.com',
    apiUrl: 'https://api.example.com',
    credentials: {
      admin: { username: process.env.PROD_ADMIN_USER!, password: process.env.PROD_ADMIN_PASS! },
      user: { username: process.env.PROD_USER_USER!, password: process.env.PROD_USER_PASS! },
      guest: { username: process.env.PROD_GUEST_USER!, password: process.env.PROD_GUEST_PASS! }
    },
    timeouts: { short: 10000, medium: 30000, long: 60000 },
    features: { payment: true, analytics: true, notifications: true }
  }
};

export function getCurrentEnvironment(): EnvironmentConfig {
  const env = process.env.TEST_ENV || 'qa';
  return environments[env] || environments.qa;
}
```

### 4.3 Secrets Management

#### Jenkins Credentials Integration

```groovy
// Jenkinsfile excerpt for credentials
environment {
  BASE_URL = credentials('app-base-url')
  API_URL = credentials('api-base-url')
  ADMIN_USER = credentials('admin-username')
  ADMIN_PASS = credentials('admin-password')
  USER_USER = credentials('user-username')
  USER_PASS = credentials('user-password')
}
```

#### Local Development with .env

```bash
# .env.local (not committed to git)
BASE_URL=https://dev.example.com
API_URL=https://api.dev.example.com
ADMIN_USER=admin@dev.com
ADMIN_PASS=admin123
USER_USER=user@dev.com
USER_PASS=user123
```

```typescript
// src/utils/env.ts
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

export const env = {
  BASE_URL: process.env.BASE_URL || 'https://example.com',
  API_URL: process.env.API_URL || 'https://api.example.com',
  ADMIN_USER: process.env.ADMIN_USER || 'admin@example.com',
  ADMIN_PASS: process.env.ADMIN_PASS || 'admin123',
  USER_USER: process.env.USER_USER || 'user@example.com',
  USER_PASS: process.env.USER_PASS || 'user123',
  CI: process.env.CI === 'true',
  HEADLESS: process.env.HEADLESS !== 'false',
  SLOW_MO: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0
};
```

## 2. Installing & Scaffolding Playwright

```bash
npm i -D @playwright/test
npx playwright install --with-deps
npx playwright codegen https://example.com
```

**Generated files of interest**

- `playwright.config.ts` — global config (projects, retries, reporters, timeouts)
- `tests/` — test specs with `test()` & `expect`

## 3. Playwright Architecture at a Glance

```
[ Test Runner ] --(workers)--> [ BrowserType ] -> [ Browser ] -> [ Context ] -> [ Page ] -> [ Locator ]
```

- **Workers**: parallel processes.
- **Context**: isolated browser session (cookies/storage). Prefer 1 context per test for test isolation.

## 4. Configuration Deep Dive

### 4.1 Example `playwright.config.ts`

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 8 : undefined,
  reporter: [ ['list'], ['html', { outputFolder: 'reports/html' }], ['allure-playwright'] ],
  use: {
    baseURL: process.env.BASE_URL || 'https://example.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } }
  ]
});
```

### 4.2 Environments & Secrets

- Use `.env` files + `dotenv` or Jenkins credentials.
- Never hardcode creds; inject via `process.env`.

## 5. Locators — Complete Mastery

### 5.1 Locator Strategy Hierarchy

#### Locator Priority Matrix

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Locator Strategy Priority                           │
├─────────────────────────────────────────────────────────────────────────────┤
│  Priority │ Strategy    │ Example                    │ Reliability │ Speed │
├───────────┼─────────────┼────────────────────────────┼─────────────┼───────┤
│     1     │ Test ID     │ data-testid="submit-btn"   │    ⭐⭐⭐⭐⭐   │ ⭐⭐⭐⭐⭐ │
│     2     │ Role        │ role="button" + name       │    ⭐⭐⭐⭐⭐   │ ⭐⭐⭐⭐  │
│     3     │ Label       │ for="email" + text         │    ⭐⭐⭐⭐   │ ⭐⭐⭐⭐  │
│     4     │ Placeholder │ placeholder="Search"       │    ⭐⭐⭐   │ ⭐⭐⭐⭐⭐ │
│     5     │ Text        │ text="Welcome"             │    ⭐⭐   │ ⭐⭐⭐⭐  │
│     6     │ CSS         │ .btn.primary               │    ⭐⭐   │ ⭐⭐⭐⭐⭐ │
│     7     │ XPath       │ //button[@id="submit"]     │    ⭐   │ ⭐⭐⭐   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 5.2 Advanced Locator Strategies

#### 1. Role-Based Locators (Most Recommended)

```typescript
// Basic role locators
const submitButton = page.getByRole('button', { name: 'Submit' });
const emailInput = page.getByRole('textbox', { name: 'Email' });
const checkbox = page.getByRole('checkbox', { name: 'Agree to terms' });

// Complex role combinations
const dialog = page.getByRole('dialog', { name: /settings/i });
const menuItem = page.getByRole('menuitem', { name: 'Profile' });
const tab = page.getByRole('tab', { name: 'Account' });

// ARIA attributes
const progressBar = page.getByRole('progressbar', { name: 'Loading' });
const slider = page.getByRole('slider', { name: 'Volume' });
const combobox = page.getByRole('combobox', { name: 'Country' });
```

#### 2. Test ID Strategy (Production Standard)

```typescript
// HTML with test IDs
<button data-testid="login-submit-btn">Sign In</button>
<input data-testid="email-input" type="email" />
<div data-testid="error-message" class="error">Invalid email</div>

// Playwright locators
const submitBtn = page.getByTestId('login-submit-btn');
const emailInput = page.getByTestId('email-input');
const errorMsg = page.getByTestId('error-message');

// Custom test ID helper
class TestLocators {
  constructor(private page: Page) {}

  // Login page
  get loginEmail() { return this.page.getByTestId('login-email'); }
  get loginPassword() { return this.page.getByTestId('login-password'); }
  get loginSubmit() { return this.page.getByTestId('login-submit'); }
  get loginError() { return this.page.getByTestId('login-error'); }

  // Dashboard page
  get dashboardHeader() { return this.page.getByTestId('dashboard-header'); }
  get userMenu() { return this.page.getByTestId('user-menu'); }
  get logoutButton() { return this.page.getByTestId('logout-btn'); }
}
```

#### 3. Label-Based Locators (Form Elements)

```typescript
// HTML with proper labels
<label for="email">Email Address</label>
<input id="email" type="email" />

<label>
  <input type="checkbox" />
  Remember me
</label>

// Playwright locators
const emailInput = page.getByLabel('Email Address');
const rememberCheckbox = page.getByLabel('Remember me');

// Complex label scenarios
const passwordInput = page.getByLabel(/password/i);
const searchInput = page.getByLabel('Search products');
```

#### 4. Text-Based Locators (Use Sparingly)

```typescript
// Exact text matching
const welcomeText = page.getByText('Welcome to our application');
const errorText = page.getByText('Invalid credentials');

// Partial text matching
const loadingText = page.getByText(/loading/i);
const successMessage = page.getByText(/successfully/i);

// Text within specific elements
const headerText = page.locator('h1').getByText('Dashboard');
const buttonText = page.getByRole('button').getByText('Save');
```

#### 5. CSS Selectors (When Needed)

```typescript
// Simple CSS selectors
const primaryButton = page.locator('.btn.btn-primary');
const navigation = page.locator('nav.main-nav');
const footer = page.locator('footer');

// Attribute selectors
const disabledButton = page.locator('button[disabled]');
const requiredInput = page.locator('input[required]');
const customClass = page.locator('[class*="custom-"]');

// Pseudo-selectors
const firstItem = page.locator('li:first-child');
const lastItem = page.locator('li:last-child');
const nthItem = page.locator('li:nth-child(3)');
```

#### 6. XPath (Legacy Support)

```typescript
// XPath for complex scenarios
const dynamicElement = page.locator('//div[contains(@class, "dynamic")]');
const parentChild = page.locator('//form//input[@type="email"]');
const attributeMatch = page.locator('//button[contains(@class, "primary")]');

// XPath with text
const textElement = page.locator('//span[text()="Welcome"]');
const partialText = page.locator('//div[contains(text(), "Loading")]');
```

### 5.3 Locator Composition & Chaining

#### Complex Locator Patterns

```typescript
// Chaining locators
const table = page.getByRole('table');
const adminRow = table.getByRole('row').filter({ hasText: 'Admin' });
const adminCheckbox = adminRow.getByRole('checkbox');

// Filtering locators
const visibleButtons = page.getByRole('button').filter({ hasText: 'Save' });
const enabledInputs = page.getByRole('textbox').filter({ hasText: '' });

// Combining strategies
const searchBox = page.getByPlaceholder('Search').or(page.getByLabel('Search'));
const submitBtn = page.getByTestId('submit').or(page.getByRole('button', { name: 'Submit' }));
```

#### Advanced Filtering

```typescript
// Multiple conditions
const activeTab = page.getByRole('tab').filter({ 
  hasText: 'Active',
  hasAttribute: { 'aria-selected': 'true' }
});

// Complex filtering
const userRow = page.getByRole('row').filter({
  has: page.getByText('john@example.com'),
  hasNot: page.getByText('inactive')
});

// Position-based selection
const firstButton = page.getByRole('button').first();
const lastInput = page.getByRole('textbox').last();
const nthElement = page.getByTestId('item').nth(2);
```

### 5.4 Locator Best Practices

#### Do's and Don'ts

```typescript
// ✅ Good practices
const submitBtn = page.getByTestId('submit-button');
const emailInput = page.getByLabel('Email');
const welcomeText = page.getByRole('heading', { name: 'Welcome' });

// ❌ Avoid these patterns
const badSelector = page.locator('.container > div > div > button');
const fragileText = page.getByText('Submit'); // Can break with UI changes
const deepXPath = page.locator('//html/body/div[1]/div[2]/button[3]');
```

#### Locator Resilience Strategies

```typescript
// Fallback locators
const submitButton = page.getByTestId('submit-btn')
  .or(page.getByRole('button', { name: 'Submit' }))
  .or(page.locator('button[type="submit"]'));

// Dynamic content handling
const loadingSpinner = page.getByTestId('loading-spinner');
const contentLoaded = page.getByTestId('content-loaded');

// Wait for element to be ready
await page.getByTestId('dynamic-content').waitFor({ state: 'visible' });
```

### 5.5 Custom Locator Utilities

#### Reusable Locator Classes

```typescript
// src/utils/LocatorUtils.ts
export class LocatorUtils {
  constructor(private page: Page) {}

  // Common form elements
  getInputByLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  getButtonByText(text: string): Locator {
    return this.page.getByRole('button', { name: text });
  }

  getLinkByText(text: string): Locator {
    return this.page.getByRole('link', { name: text });
  }

  // Table utilities
  getTableRowByText(text: string): Locator {
    return this.page.getByRole('row').filter({ hasText: text });
  }

  getTableCell(row: Locator, columnIndex: number): Locator {
    return row.getByRole('cell').nth(columnIndex);
  }

  // Modal/Dialog utilities
  getModalByTitle(title: string): Locator {
    return this.page.getByRole('dialog', { name: title });
  }

  getModalButton(modal: Locator, buttonText: string): Locator {
    return modal.getByRole('button', { name: buttonText });
  }

  // Navigation utilities
  getNavItem(text: string): Locator {
    return this.page.getByRole('navigation').getByRole('link', { name: text });
  }

  getBreadcrumb(text: string): Locator {
    return this.page.getByRole('navigation').getByText(text);
  }
}
```

#### Page-Specific Locator Helpers

```typescript
// src/pages/LoginPage.ts
export class LoginPage extends BasePage {
  // Locators
  readonly emailInput = this.byTestId('login-email');
  readonly passwordInput = this.byTestId('login-password');
  readonly submitButton = this.byTestId('login-submit');
  readonly errorMessage = this.byTestId('login-error');
  readonly forgotPasswordLink = this.byTestId('forgot-password');

  // Helper methods
  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  // Composite actions
  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSubmit();
  }
}
```

### 5.2 Composing Locators

```ts
const dialog = page.getByRole('dialog', { name: /settings/i });
await dialog.getByRole('button', { name: 'Save' }).click();
await page.getByRole('list').locator('li').nth(2).click();
await page.getByTestId('row').filter({ hasText: 'Admin' }).getByRole('checkbox').check();
```

### 5.3 Anti‑Patterns & Fixes

- ❌ `page.waitForTimeout(5000)` → ✅ rely on **auto‑waiting** or assertion waiters.
- ❌ Deep `:nth-child` chains → ✅ role/test‑id based locators.

## 6. Waiting Strategies — Auto vs Explicit

### 6.1 Understanding Auto-Waiting

#### Auto-Wait Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Auto-Wait Process                                │
├─────────────────────────────────────────────────────────────────────────────┤
│  Action Triggered (click, fill, check)                                    │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ 1. Wait for Element Visibility                                      │   │
│  │    - Element is not hidden                                          │   │
│  │    - Element has non-zero size                                      │   │
│  │    - Element is not covered by other elements                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ 2. Wait for Element Stability                                       │   │
│  │    - Element position is stable                                     │   │
│  │    - Element size is stable                                         │   │
│  │    - No ongoing animations                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ 3. Wait for Element Actionability                                   │   │
│  │    - Element is enabled (not disabled)                             │   │
│  │    - Element is not read-only                                       │   │
│  │    - Element is not covered by overlay                              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│  Action Executed                                                        │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Auto-Wait Examples

```typescript
// These actions automatically wait for elements to be ready
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByLabel('Email').fill('user@example.com');
await page.getByRole('checkbox').check();
await page.getByTestId('dropdown').selectOption('option1');

// Auto-wait also applies to assertions
await expect(page.getByText('Success')).toBeVisible();
await expect(page.getByRole('button')).toBeEnabled();
```

### 6.2 Explicit Wait Strategies

#### 1. Page-Level Waits

```typescript
// Navigation waits
await page.waitForURL('**/dashboard');
await page.waitForURL(/dashboard/);
await page.waitForURL(url => url.includes('dashboard'));

// Load state waits
await page.waitForLoadState('domcontentloaded');
await page.waitForLoadState('load');
await page.waitForLoadState('networkidle');

// Function waits
await page.waitForFunction(() => window.appReady === true);
await page.waitForFunction(() => document.querySelector('.loading') === null);
await page.waitForFunction(() => localStorage.getItem('token') !== null);
```

#### 2. Element-Level Waits

```typescript
// Element state waits
await page.getByTestId('loading').waitFor({ state: 'hidden' });
await page.getByTestId('content').waitFor({ state: 'visible' });
await page.getByTestId('button').waitFor({ state: 'attached' });
await page.getByTestId('modal').waitFor({ state: 'detached' });

// Custom timeout
await page.getByTestId('slow-element').waitFor({ 
  state: 'visible', 
  timeout: 10000 
});

// Wait for multiple conditions
await page.getByTestId('form').waitFor({ 
  state: 'visible',
  has: page.getByTestId('submit-button')
});
```

#### 3. Network Waits

```typescript
// Wait for specific requests
await page.waitForRequest(request => 
  request.url().includes('/api/users') && 
  request.method() === 'POST'
);

await page.waitForResponse(response => 
  response.url().includes('/api/login') && 
  response.status() === 200
);

// Wait for request completion
const [response] = await Promise.all([
  page.waitForResponse('**/api/data'),
  page.getByTestId('load-data').click()
]);

// Wait for multiple responses
await Promise.all([
  page.waitForResponse('**/api/users'),
  page.waitForResponse('**/api/settings'),
  page.goto('/dashboard')
]);
```

### 6.3 Advanced Waiting Patterns

#### 1. Conditional Waits

```typescript
// Wait for element with retry logic
async function waitForElementWithRetry(
  page: Page, 
  selector: string, 
  maxAttempts = 3
): Promise<Locator> {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const element = page.locator(selector);
      await element.waitFor({ state: 'visible', timeout: 5000 });
      return element;
    } catch (error) {
      if (i === maxAttempts - 1) throw error;
      await page.waitForTimeout(1000);
    }
  }
  throw new Error(`Element ${selector} not found after ${maxAttempts} attempts`);
}

// Wait for dynamic content
async function waitForDynamicContent(page: Page, content: string): Promise<void> {
  await page.waitForFunction(
    (text) => document.body.textContent?.includes(text),
    content,
    { timeout: 10000 }
  );
}
```

#### 2. Polling Waits

```typescript
// Custom polling function
async function waitForCondition(
  condition: () => Promise<boolean>,
  timeout = 10000,
  interval = 100
): Promise<void> {
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await new Promise(resolve => setTimeout(resolve, interval));
  }

  throw new Error('Condition not met within timeout');
}

// Usage examples
await waitForCondition(async () => {
  const count = await page.getByTestId('item-count').textContent();
  return count === '5';
});

await waitForCondition(async () => {
  const isVisible = await page.getByTestId('success-message').isVisible();
  return isVisible;
});
```

#### 3. Smart Wait Utilities

```typescript
// src/utils/WaitUtils.ts
export class WaitUtils {
  constructor(private page: Page) {}

  // Wait for page to be ready
  async waitForPageReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForFunction(() => {
      return document.readyState === 'complete' && 
             !document.querySelector('.loading');
    });
  }

  // Wait for API call to complete
  async waitForApiCall(urlPattern: string, method = 'GET'): Promise<Response> {
    return await this.page.waitForResponse(
      response => response.url().includes(urlPattern) && 
                 response.request().method() === method
    );
  }

  // Wait for toast notification
  async waitForToast(message: string, timeout = 5000): Promise<void> {
    await this.page.getByRole('status')
      .filter({ hasText: message })
      .waitFor({ state: 'visible', timeout });
  }

  // Wait for modal to appear and be interactive
  async waitForModal(title: string): Promise<Locator> {
    const modal = this.page.getByRole('dialog', { name: title });
    await modal.waitFor({ state: 'visible' });
    await modal.waitFor({ state: 'attached' });
    return modal;
  }

  // Wait for element to be clickable
  async waitForClickable(selector: string): Promise<Locator> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible' });
    await element.waitFor({ state: 'attached' });

    // Additional check for clickability
    await this.page.waitForFunction(
      (sel) => {
        const el = document.querySelector(sel);
        return el && !el.hasAttribute('disabled') && 
               !el.classList.contains('disabled');
      },
      selector
    );

    return element;
  }
}
```

### 6.4 Timeout Management

#### Timeout Configuration Strategy

```typescript
// src/config/timeouts.ts
export const TIMEOUTS = {
  SHORT: 5000,      // Quick interactions
  MEDIUM: 15000,    // Normal operations
  LONG: 30000,      // Complex operations
  VERY_LONG: 60000, // API calls, file uploads
  NETWORK: 10000,   // Network requests
  ANIMATION: 3000,  // CSS animations
  RENDER: 5000      // DOM rendering
} as const;

// Timeout-aware wait utilities
export class TimeoutAwareWaits {
  constructor(private page: Page) {}

  async waitForElement(
    selector: string, 
    timeout = TIMEOUTS.MEDIUM
  ): Promise<Locator> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible', timeout });
    return element;
  }

  async waitForNetworkIdle(timeout = TIMEOUTS.NETWORK): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  async waitForAnimation(selector: string): Promise<void> {
    await this.page.waitForFunction(
      (sel) => {
        const element = document.querySelector(sel);
        return element && !element.classList.contains('animating');
      },
      selector,
      { timeout: TIMEOUTS.ANIMATION }
    );
  }
}
```

#### Environment-Specific Timeouts

```typescript
// Adjust timeouts based on environment
const getTimeout = (baseTimeout: number): number => {
  if (process.env.CI) {
    return baseTimeout * 2; // Slower in CI
  }
  if (process.env.SLOW_MO) {
    return baseTimeout * 1.5; // Slower with slowMo
  }
  return baseTimeout;
};

// Usage
await page.getByTestId('button').click();
await page.waitForURL('**/dashboard', { 
  timeout: getTimeout(TIMEOUTS.MEDIUM) 
});
```

### 6.5 Wait Best Practices

#### Do's and Don'ts

```typescript
// ✅ Good practices
await expect(page.getByTestId('success')).toBeVisible();
await page.waitForURL('**/dashboard');
await page.waitForLoadState('networkidle');

// ❌ Avoid these patterns
await page.waitForTimeout(5000); // Arbitrary waits
await page.waitForSelector('.loading'); // Brittle selectors
await new Promise(resolve => setTimeout(resolve, 3000)); // Manual delays
```

#### Wait Strategy Decision Tree

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Wait Strategy Decision Tree                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Is it a user action? (click, fill, type)                                 │
│  ├─ Yes → Use auto-wait (no explicit wait needed)                         │
│  └─ No → Continue to next question                                         │
│                                                                             │
│  Is it a navigation event?                                                 │
│  ├─ Yes → Use page.waitForURL() or page.waitForLoadState()                │
│  └─ No → Continue to next question                                         │
│                                                                             │
│  Is it a network request?                                                  │
│  ├─ Yes → Use page.waitForRequest() or page.waitForResponse()             │
│  └─ No → Continue to next question                                         │
│                                                                             │
│  Is it a dynamic content change?                                           │
│  ├─ Yes → Use expect().toBeVisible() or element.waitFor()                 │
│  └─ No → Continue to next question                                         │
│                                                                             │
│  Is it a complex condition?                                                │
│  ├─ Yes → Use page.waitForFunction() or custom polling                    │
│  └─ No → Re-evaluate your approach                                         │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 7. Assertions & Validation — Complete Coverage

### 7.1 Assertion Categories & Best Practices

#### Assertion Type Classification

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Assertion Type Matrix                               │
├─────────────────────────────────────────────────────────────────────────────┤
│  Category        │ Examples                    │ Use Case           │ Level │
├──────────────────┼─────────────────────────────┼────────────────────┼───────┤
│ Visibility       │ toBeVisible, toBeHidden    │ UI State           │ High  │
│ State            │ toBeEnabled, toBeDisabled  │ Interactive State  │ High  │
│ Content          │ toHaveText, toContainText  │ Text Validation    │ High  │
│ Attributes       │ toHaveAttribute, toHaveClass│ DOM Properties     │ Medium│
│ Navigation       │ toHaveURL, toHaveTitle     │ Page Navigation    │ High  │
│ Collections      │ toHaveCount, toContainText │ List Validation    │ Medium│
│ API              │ Response Status, JSON Body  │ API Validation     │ High  │
│ Performance      │ Response Time, Load Time    │ Performance Tests  │ Low   │
│ Accessibility    │ ARIA Attributes, Roles     │ A11y Validation    │ Medium│
└─────────────────────────────────────────────────────────────────────────────┘
```

### 7.2 Comprehensive Assertion Examples

#### 1. Visibility & State Assertions

```typescript
// Basic visibility
await expect(page.getByTestId('submit-button')).toBeVisible();
await expect(page.getByTestId('loading-spinner')).toBeHidden();

// Interactive state
await expect(page.getByTestId('submit-button')).toBeEnabled();
await expect(page.getByTestId('disabled-button')).toBeDisabled();
await expect(page.getByTestId('checkbox')).toBeChecked();
await expect(page.getByTestId('unchecked-box')).not.toBeChecked();

// Focus state
await expect(page.getByTestId('focused-input')).toBeFocused();

// Element state combinations
await expect(page.getByTestId('form')).toBeVisible();
await expect(page.getByTestId('form')).toBeEnabled();
await expect(page.getByTestId('form')).not.toBeDisabled();
```

#### 2. Content & Text Assertions

```typescript
// Exact text matching
await expect(page.getByTestId('welcome-message')).toHaveText('Welcome, John!');
await expect(page.getByTestId('error-message')).toHaveText('Invalid email address');

// Partial text matching
await expect(page.getByTestId('status-message')).toContainText('successfully');
await expect(page.getByTestId('description')).toContainText('updated');

// Text with regex
await expect(page.getByTestId('timestamp')).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
await expect(page.getByTestId('email')).toHaveText(/^[^@]+@[^@]+\.[^@]+$/);

// Case-insensitive matching
await expect(page.getByTestId('header')).toHaveText(/welcome/i);

// Multiple text conditions
await expect(page.getByTestId('user-info')).toContainText('John');
await expect(page.getByTestId('user-info')).toContainText('Doe');
await expect(page.getByTestId('user-info')).toContainText('john@example.com');
```

#### 3. Attribute & Property Assertions

```typescript
// Attribute assertions
await expect(page.getByTestId('link')).toHaveAttribute('href', '/dashboard');
await expect(page.getByTestId('input')).toHaveAttribute('type', 'email');
await expect(page.getByTestId('button')).toHaveAttribute('disabled');

// Class assertions
await expect(page.getByTestId('button')).toHaveClass('btn-primary');
await expect(page.getByTestId('alert')).toHaveClass(/alert-/);
await expect(page.getByTestId('container')).not.toHaveClass('hidden');

// Value assertions
await expect(page.getByTestId('input')).toHaveValue('john@example.com');
await expect(page.getByTestId('textarea')).toHaveValue('Sample text');

// Property assertions
await expect(page.getByTestId('checkbox')).toHaveProperty('checked', true);
await expect(page.getByTestId('input')).toHaveProperty('value', 'test');
```

#### 4. Navigation & URL Assertions

```typescript
// URL assertions
await expect(page).toHaveURL('https://example.com/dashboard');
await expect(page).toHaveURL(/dashboard/);
await expect(page).toHaveURL(url => url.includes('dashboard'));

// Title assertions
await expect(page).toHaveTitle('Dashboard - My App');
await expect(page).toHaveTitle(/Dashboard/);

// Navigation state
await expect(page).toHaveURL(/\/users\/\d+/);
await expect(page).not.toHaveURL(/\/login/);
```

#### 5. Collection & List Assertions

```typescript
// Count assertions
await expect(page.getByTestId('user-list').getByTestId('user-item')).toHaveCount(5);
await expect(page.getByTestId('todo-list').getByTestId('todo-item')).toHaveCount(3);

// Array content assertions
const items = page.getByTestId('list-item');
await expect(items).toHaveCount(3);
await expect(items.nth(0)).toHaveText('First item');
await expect(items.nth(1)).toHaveText('Second item');
await expect(items.nth(2)).toHaveText('Third item');

// Filtered collections
const activeItems = page.getByTestId('todo-item').filter({ hasText: 'Active' });
await expect(activeItems).toHaveCount(2);

// Complex collection validation
const tableRows = page.getByTestId('data-table').getByTestId('table-row');
await expect(tableRows).toHaveCount(10);
await expect(tableRows.filter({ hasText: 'Admin' })).toHaveCount(2);
await expect(tableRows.filter({ hasText: 'Active' })).toHaveCount(8);
```

#### 6. API Response Assertions

```typescript
// Using request fixture for API testing
test('API response validation', async ({ request }) => {
  const response = await request.get('/api/users');

  // Status assertions
  await expect(response).toBeOK();
  await expect(response).toHaveStatus(200);

  // JSON body assertions
  const body = await response.json();
  await expect(body).toHaveProperty('users');
  await expect(body.users).toHaveLength(5);
  await expect(body.users[0]).toHaveProperty('id');
  await expect(body.users[0]).toHaveProperty('name');

  // Header assertions
  await expect(response).toHaveHeader('content-type', 'application/json');
  await expect(response).toHaveHeader('cache-control');
});

// Response time assertions
test('API performance', async ({ request }) => {
  const startTime = Date.now();
  const response = await request.get('/api/data');
  const responseTime = Date.now() - startTime;

  await expect(response).toBeOK();
  await expect(responseTime).toBeLessThan(1000); // Less than 1 second
});
```

### 7.3 Advanced Assertion Patterns

#### 1. Custom Assertion Functions

```typescript
// src/utils/AssertionUtils.ts
export class AssertionUtils {
  constructor(private page: Page) {}

  // Custom assertion for form validation
  async assertFormValid(formSelector: string): Promise<void> {
    const form = this.page.locator(formSelector);
    await expect(form).toBeVisible();
    await expect(form).not.toHaveClass('invalid');

    // Check for validation errors
    const errors = form.locator('.error-message');
    await expect(errors).toHaveCount(0);
  }

  // Custom assertion for toast notifications
  async assertToastShown(message: string, type: 'success' | 'error' | 'warning' = 'success'): Promise<void> {
    const toast = this.page.getByRole('status').filter({ hasText: message });
    await expect(toast).toBeVisible();
    await expect(toast).toHaveClass(`toast-${type}`);
  }

  // Custom assertion for modal state
  async assertModalOpen(title: string): Promise<void> {
    const modal = this.page.getByRole('dialog', { name: title });
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('aria-hidden', 'false');
  }

  // Custom assertion for loading state
  async assertLoadingComplete(): Promise<void> {
    await expect(this.page.getByTestId('loading-spinner')).toBeHidden();
    await expect(this.page.getByTestId('content')).toBeVisible();
  }

  // Custom assertion for accessibility
  async assertAccessible(element: Locator): Promise<void> {
    await expect(element).toHaveAttribute('aria-label');
    await expect(element).not.toHaveAttribute('aria-hidden', 'true');
  }
}
```

#### 2. Soft Assertions & Aggregate Failures

```typescript
// Soft assertions for non-critical validations
test('comprehensive form validation', async ({ page, expect }) => {
  const form = page.getByTestId('registration-form');

  // Critical assertions (will fail test immediately)
  await expect(form).toBeVisible();
  await expect(form.getByTestId('email-input')).toBeVisible();

  // Soft assertions (will collect all failures)
  await expect.soft(form.getByTestId('name-input')).toBeVisible();
  await expect.soft(form.getByTestId('password-input')).toBeVisible();
  await expect.soft(form.getByTestId('confirm-password')).toBeVisible();
  await expect.soft(form.getByTestId('terms-checkbox')).toBeVisible();

  // All soft assertions will be reported together
});

// Conditional soft assertions
test('conditional validation', async ({ page, expect }) => {
  const isFeatureEnabled = await page.getByTestId('feature-flag').isVisible();

  if (isFeatureEnabled) {
    await expect.soft(page.getByTestId('new-feature')).toBeVisible();
  } else {
    await expect.soft(page.getByTestId('legacy-feature')).toBeVisible();
  }
});
```

#### 3. Custom Matchers (Advanced)

```typescript
// src/support/custom-matchers.ts
declare global {
  namespace PlaywrightTest {
    interface Matchers<R> {
      toBeJson(): R;
      toHaveValidEmail(): R;
      toBeValidDate(): R;
      toHaveValidUrl(): R;
      toBeInViewport(): R;
    }
  }
}

// Custom matcher implementations
export const customMatchers = {
  toBeJson: async (locator: Locator) => {
    const text = await locator.textContent();
    try {
      JSON.parse(text || '');
      return { pass: true };
    } catch {
      return { 
        pass: false, 
        message: () => `Expected ${text} to be valid JSON` 
      };
    }
  },

  toHaveValidEmail: async (locator: Locator) => {
    const text = await locator.textContent();
    const emailRegex = /^[^@]+@[^@]+\.[^@]+$/;
    const isValid = emailRegex.test(text || '');
    return {
      pass: isValid,
      message: () => `Expected ${text} to be a valid email address`
    };
  },

  toBeValidDate: async (locator: Locator) => {
    const text = await locator.textContent();
    const date = new Date(text || '');
    const isValid = !isNaN(date.getTime());
    return {
      pass: isValid,
      message: () => `Expected ${text} to be a valid date`
    };
  },

  toHaveValidUrl: async (locator: Locator) => {
    const text = await locator.textContent();
    try {
      new URL(text || '');
      return { pass: true };
    } catch {
      return {
        pass: false,
        message: () => `Expected ${text} to be a valid URL`
      };
    }
  },

  toBeInViewport: async (locator: Locator) => {
    const isInViewport = await locator.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= window.innerHeight;
    });
    return {
      pass: isInViewport,
      message: () => 'Expected element to be in viewport'
    };
  }
};

// Register custom matchers
expect.extend(customMatchers);
```

### 7.4 Assertion Best Practices

#### Assertion Strategy Decision Tree

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      Assertion Strategy Guide                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  What are you validating?                                                   │
│  ├─ Element visibility → toBeVisible() / toBeHidden()                      │
│  ├─ Interactive state → toBeEnabled() / toBeDisabled()                     │
│  ├─ Content/Text → toHaveText() / toContainText()                         │
│  ├─ Attributes → toHaveAttribute() / toHaveClass()                         │
│  ├─ Navigation → toHaveURL() / toHaveTitle()                               │
│  ├─ Collections → toHaveCount() / toContainText()                          │
│  ├─ API responses → toBeOK() / toHaveStatus()                              │
│  └─ Custom logic → Custom matchers / Assertion functions                   │
│                                                                             │
│  Is it critical for test flow?                                              │
│  ├─ Yes → Use regular assertions (test stops on failure)                   │
│  └─ No → Use soft assertions (collects all failures)                       │
│                                                                             │
│  Is it a complex validation?                                                │
│  ├─ Yes → Create custom assertion function                                 │
│  └─ No → Use built-in assertions                                           │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Assertion Performance Tips

```typescript
// ✅ Efficient assertions
await expect(page.getByTestId('success')).toBeVisible(); // Fast
await expect(page.getByTestId('count')).toHaveText('5'); // Fast

// ❌ Inefficient assertions
await expect(page.locator('*')).toHaveCount(100); // Slow
await expect(page.getByText(/.*/)).toBeVisible(); // Very slow

// ✅ Batch assertions when possible
const form = page.getByTestId('form');
await expect(form).toBeVisible();
await expect(form.getByTestId('email')).toBeVisible();
await expect(form.getByTestId('password')).toBeVisible();

// ❌ Avoid multiple page queries
await expect(page.getByTestId('email')).toBeVisible();
await expect(page.getByTestId('password')).toBeVisible();
await expect(page.getByTestId('submit')).toBeVisible();
```

## 8. Test Data, Fixtures, and Reuse

### 8.1 Test Fixtures

```ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

type Fixtures = { loginPage: LoginPage };

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  }
});
```

### 8.2 Auth Reuse with Storage State

```ts
// scripts/auth.setup.ts
import { chromium } from '@playwright/test';
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(process.env.BASE_URL!);
  // perform login
  await context.storageState({ path: 'storage/auth.json' });
  await browser.close();
})();
```

And in config:

```ts
use: { storageState: 'storage/auth.json' }
```

# Part III — Page Object Model & Design Patterns

## 10. POM Architecture & Best Practices

### 10.1 POM Architecture Overview

#### POM Hierarchy Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Page Object Model Architecture                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Test Specs    │    │   Test Specs    │    │   Test Specs    │        │
│  │                 │    │                 │    │                 │        │
│  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │        │
│  │ │ LoginPage   │ │    │ │DashboardPage│ │    │ │ ProductPage │ │        │
│  │ │             │ │    │ │             │ │    │ │             │ │        │
│  │ └─────────────┘ │    │ └─────────────┘ │    │ └─────────────┘ │        │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘        │
│           │                       │                       │                │
│           └───────────────────────┼───────────────────────┘                │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    BasePage (Abstract)                            │    │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │    │
│  │  │ Common Methods  │  │ Common Locators │  │ Common Utils    │  │    │
│  │  │                 │  │                 │  │                 │  │    │
│  │  │ • goto()        │  │ • byTestId()    │  │ • takeScreenshot│  │    │
│  │  │ • waitForLoad() │  │ • byRole()      │  │ • waitForToast()│  │    │
│  │  │ • assertUrl()   │  │ • byLabel()     │  │ • assertToast() │  │    │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Playwright Page                                 │    │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │    │
│  │  │ Page Actions    │  │ Page Locators   │  │ Page Events     │  │    │
│  │  │                 │  │                 │  │                 │  │    │
│  │  │ • click()       │  │ • getByRole()   │  │ • waitForURL()  │  │    │
│  │  │ • fill()        │  │ • getByText()   │  │ • waitForLoad() │  │    │
│  │  │ • type()        │  │ • getByLabel()  │  │ • waitForEvent()│  │    │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 10.2 Complete Project Structure

#### Enhanced Folder Structure

```
playwright-typescript-framework/
├── src/
│   ├── pages/
│   │   ├── base/
│   │   │   ├── BasePage.ts
│   │   │   ├── BaseComponent.ts
│   │   │   └── BaseModal.ts
│   │   ├── auth/
│   │   │   ├── LoginPage.ts
│   │   │   ├── RegisterPage.ts
│   │   │   └── ForgotPasswordPage.ts
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.ts
│   │   │   ├── ProfilePage.ts
│   │   │   └── SettingsPage.ts
│   │   ├── ecommerce/
│   │   │   ├── ProductPage.ts
│   │   │   ├── CartPage.ts
│   │   │   └── CheckoutPage.ts
│   │   └── components/
│   │       ├── HeaderComponent.ts
│   │       ├── NavigationComponent.ts
│   │       └── FooterComponent.ts
│   ├── utils/
│   │   ├── api/
│   │   │   ├── ApiClient.ts
│   │   │   ├── AuthApi.ts
│   │   │   └── UserApi.ts
│   │   ├── data/
│   │   │   ├── TestDataGenerator.ts
│   │   │   ├── UserData.ts
│   │   │   └── ProductData.ts
│   │   ├── helpers/
│   │   │   ├── WaitUtils.ts
│   │   │   ├── AssertionUtils.ts
│   │   │   └── LocatorUtils.ts
│   │   └── logger/
│   │       └── Logger.ts
│   ├── config/
│   │   ├── environments.ts
│   │   ├── timeouts.ts
│   │   └── constants.ts
│   └── support/
│       ├── fixtures/
│       │   ├── auth.fixture.ts
│       │   ├── data.fixture.ts
│       │   └── api.fixture.ts
│       ├── hooks/
│       │   ├── global-setup.ts
│       │   ├── global-teardown.ts
│       │   └── test-hooks.ts
│       └── custom-matchers.ts
├── tests/
│   ├── specs/
│   │   ├── auth/
│   │   │   ├── login.spec.ts
│   │   │   ├── register.spec.ts
│   │   │   └── forgot-password.spec.ts
│   │   ├── dashboard/
│   │   │   ├── dashboard.spec.ts
│   │   │   ├── profile.spec.ts
│   │   │   └── settings.spec.ts
│   │   └── ecommerce/
│   │       ├── product.spec.ts
│   │       ├── cart.spec.ts
│   │       └── checkout.spec.ts
│   ├── fixtures/
│   │   ├── test-data.ts
│   │   └── mock-data.ts
│   └── data/
│       ├── users.json
│       ├── products.json
│       └── test-config.json
├── features/
│   ├── auth/
│   │   ├── login.feature
│   │   ├── register.feature
│   │   └── forgot-password.feature
│   ├── dashboard/
│   │   ├── dashboard.feature
│   │   └── profile.feature
│   └── ecommerce/
│       ├── product.feature
│       └── checkout.feature
├── reports/
│   ├── allure-results/
│   ├── allure-report/
│   ├── html/
│   └── screenshots/
├── config/
│   ├── playwright.config.ts
│   ├── bdd.config.ts
│   └── jest.config.ts
├── scripts/
│   ├── setup.sh
│   ├── run-tests.sh
│   └── generate-report.sh
└── docs/
    ├── README.md
    ├── API.md
    └── DEPLOYMENT.md
```

### 10.3 Advanced Base Page Implementation

#### Comprehensive BasePage Class

```typescript
// src/pages/base/BasePage.ts
import { Page, Locator, expect, type Expect } from '@playwright/test';
import { WaitUtils } from '@utils/helpers/WaitUtils';
import { AssertionUtils } from '@utils/helpers/AssertionUtils';
import { Logger } from '@utils/logger/Logger';

export abstract class BasePage {
  protected readonly waitUtils: WaitUtils;
  protected readonly assertionUtils: AssertionUtils;
  protected readonly logger: Logger;

  constructor(protected readonly page: Page) {
    this.waitUtils = new WaitUtils(page);
    this.assertionUtils = new AssertionUtils(page);
    this.logger = new Logger(this.constructor.name);
  }

  // ==================== Navigation Methods ====================

  async goto(path: string): Promise<void> {
    this.logger.info(`Navigating to: ${path}`);
    await this.page.goto(path);
    await this.waitForPageReady();
  }

  async waitForPageReady(): Promise<void> {
    await this.waitUtils.waitForPageReady();
  }

  async waitForUrl(url: string | RegExp): Promise<void> {
    await this.page.waitForURL(url);
  }

  // ==================== Common Locator Methods ====================

  protected byTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  protected byRole(role: string, options?: { name?: string | RegExp }): Locator {
    return this.page.getByRole(role, options);
  }

  protected byLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  protected byText(text: string | RegExp): Locator {
    return this.page.getByText(text);
  }

  protected byPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder);
  }

  // ==================== Common Action Methods ====================

  async click(locator: Locator, options?: { timeout?: number }): Promise<void> {
    this.logger.info(`Clicking element: ${locator}`);
    await locator.click(options);
  }

  async fill(locator: Locator, value: string): Promise<void> {
    this.logger.info(`Filling element with: ${value}`);
    await locator.fill(value);
  }

  async type(locator: Locator, text: string): Promise<void> {
    this.logger.info(`Typing: ${text}`);
    await locator.type(text);
  }

  async selectOption(locator: Locator, value: string | string[]): Promise<void> {
    this.logger.info(`Selecting option: ${value}`);
    await locator.selectOption(value);
  }

  async check(locator: Locator): Promise<void> {
    this.logger.info('Checking element');
    await locator.check();
  }

  async uncheck(locator: Locator): Promise<void> {
    this.logger.info('Unchecking element');
    await locator.uncheck();
  }

  // ==================== Common Assertion Methods ====================

  async assertVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async assertHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden();
  }

  async assertEnabled(locator: Locator): Promise<void> {
    await expect(locator).toBeEnabled();
  }

  async assertDisabled(locator: Locator): Promise<void> {
    await expect(locator).toBeDisabled();
  }

  async assertText(locator: Locator, text: string | RegExp): Promise<void> {
    await expect(locator).toHaveText(text);
  }

  async assertContainsText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text);
  }

  async assertUrl(url: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  async assertTitle(title: string | RegExp): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  // ==================== Toast & Notification Methods ====================

  async waitForToast(message: string, timeout = 5000): Promise<void> {
    await this.waitUtils.waitForToast(message, timeout);
  }

  async assertToast(message: string): Promise<void> {
    await this.assertionUtils.assertToastShown(message);
  }

  async assertToastWithType(message: string, type: 'success' | 'error' | 'warning'): Promise<void> {
    await this.assertionUtils.assertToastShown(message, type);
  }

  // ==================== Modal & Dialog Methods ====================

  async waitForModal(title: string): Promise<Locator> {
    return await this.waitUtils.waitForModal(title);
  }

  async assertModalOpen(title: string): Promise<void> {
    await this.assertionUtils.assertModalOpen(title);
  }

  async closeModal(modal: Locator): Promise<void> {
    const closeButton = modal.getByRole('button', { name: /close|cancel|x/i });
    await this.click(closeButton);
  }

  // ==================== Utility Methods ====================

  async takeScreenshot(name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${name}-${timestamp}.png`;
    await this.page.screenshot({ 
      path: `reports/screenshots/${filename}`,
      fullPage: true 
    });
    this.logger.info(`Screenshot saved: ${filename}`);
  }

  async waitForElement(selector: string, timeout = 5000): Promise<Locator> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible', timeout });
    return element;
  }

  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async getElementText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  async getElementValue(locator: Locator): Promise<string> {
    return await locator.inputValue();
  }

  // ==================== Form Methods ====================

  async fillForm(formData: Record<string, string>): Promise<void> {
    for (const [field, value] of Object.entries(formData)) {
      const locator = this.byTestId(field);
      await this.fill(locator, value);
    }
  }

  async submitForm(formLocator: Locator): Promise<void> {
    const submitButton = formLocator.getByRole('button', { name: /submit|save|create/i });
    await this.click(submitButton);
  }

  async clearForm(formLocator: Locator): Promise<void> {
    const inputs = formLocator.locator('input, textarea, select');
    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);
      await input.clear();
    }
  }

  // ==================== Table Methods ====================

  async getTableRowByText(tableLocator: Locator, text: string): Promise<Locator> {
    return tableLocator.getByRole('row').filter({ hasText: text });
  }

  async getTableCell(row: Locator, columnIndex: number): Promise<Locator> {
    return row.getByRole('cell').nth(columnIndex);
  }

  async assertTableRowCount(tableLocator: Locator, expectedCount: number): Promise<void> {
    const rows = tableLocator.getByRole('row');
    await expect(rows).toHaveCount(expectedCount);
  }

  // ==================== Loading State Methods ====================

  async waitForLoadingComplete(): Promise<void> {
    await this.waitUtils.waitForLoadingComplete();
  }

  async assertLoadingComplete(): Promise<void> {
    await this.assertionUtils.assertLoadingComplete();
  }

  // ==================== Error Handling ====================

  async handleError(error: Error): Promise<void> {
    this.logger.error(`Error occurred: ${error.message}`);
    await this.takeScreenshot('error');
    throw error;
  }

  async retryAction<T>(
    action: () => Promise<T>,
    maxAttempts = 3,
    delay = 1000
  ): Promise<T> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await action();
      } catch (error) {
        if (attempt === maxAttempts) {
          throw error;
        }
        this.logger.warn(`Attempt ${attempt} failed, retrying...`);
        await this.page.waitForTimeout(delay);
      }
    }
    throw new Error('Action failed after all retry attempts');
  }
}
```

### 10.4 Concrete Page Implementation

#### LoginPage Example

```typescript
// src/pages/auth/LoginPage.ts
import { BasePage } from '@pages/base/BasePage';
import { expect } from '@playwright/test';

export class LoginPage extends BasePage {
  // ==================== Locators ====================

  // Form elements
  readonly emailInput = this.byTestId('login-email');
  readonly passwordInput = this.byTestId('login-password');
  readonly submitButton = this.byTestId('login-submit');
  readonly rememberMeCheckbox = this.byTestId('remember-me');

  // Links and buttons
  readonly forgotPasswordLink = this.byTestId('forgot-password');
  readonly registerLink = this.byTestId('register-link');

  // Messages and errors
  readonly errorMessage = this.byTestId('login-error');
  readonly successMessage = this.byTestId('login-success');

  // Social login buttons
  readonly googleLoginButton = this.byTestId('google-login');
  readonly facebookLoginButton = this.byTestId('facebook-login');

  // Form container
  readonly loginForm = this.byTestId('login-form');

  // ==================== Navigation ====================

  async goto(): Promise<void> {
    await this.goto('/login');
    await this.waitForPageReady();
    await this.assertOnLoginPage();
  }

  // ==================== Actions ====================

  async fillEmail(email: string): Promise<void> {
    await this.fill(this.emailInput, email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  async clickSubmit(): Promise<void> {
    await this.click(this.submitButton);
  }

  async checkRememberMe(): Promise<void> {
    await this.check(this.rememberMeCheckbox);
  }

  async uncheckRememberMe(): Promise<void> {
    await this.uncheck(this.rememberMeCheckbox);
  }

  async clickForgotPassword(): Promise<void> {
    await this.click(this.forgotPasswordLink);
  }

  async clickRegister(): Promise<void> {
    await this.click(this.registerLink);
  }

  async clickGoogleLogin(): Promise<void> {
    await this.click(this.googleLoginButton);
  }

  async clickFacebookLogin(): Promise<void> {
    await this.click(this.facebookLoginButton);
  }

  // ==================== Composite Actions ====================

  async login(email: string, password: string, rememberMe = false): Promise<void> {
    this.logger.info(`Logging in with email: ${email}`);

    await this.fillEmail(email);
    await this.fillPassword(password);

    if (rememberMe) {
      await this.checkRememberMe();
    }

    await this.clickSubmit();
    await this.waitForLoginComplete();
  }

  async loginWithGoogle(): Promise<void> {
    await this.clickGoogleLogin();
    // Handle Google OAuth flow
    await this.handleGoogleOAuth();
  }

  async loginWithFacebook(): Promise<void> {
    await this.clickFacebookLogin();
    // Handle Facebook OAuth flow
    await this.handleFacebookOAuth();
  }

  // ==================== Assertions ====================

  async assertOnLoginPage(): Promise<void> {
    await this.assertUrl(/\/login/);
    await this.assertVisible(this.loginForm);
    await this.assertVisible(this.emailInput);
    await this.assertVisible(this.passwordInput);
    await this.assertVisible(this.submitButton);
  }

  async assertLoginFormVisible(): Promise<void> {
    await this.assertVisible(this.loginForm);
  }

  async assertEmailFieldVisible(): Promise<void> {
    await this.assertVisible(this.emailInput);
  }

  async assertPasswordFieldVisible(): Promise<void> {
    await this.assertVisible(this.passwordInput);
  }

  async assertSubmitButtonEnabled(): Promise<void> {
    await this.assertEnabled(this.submitButton);
  }

  async assertSubmitButtonDisabled(): Promise<void> {
    await this.assertDisabled(this.submitButton);
  }

  async assertErrorMessage(message: string): Promise<void> {
    await this.assertText(this.errorMessage, message);
  }

  async assertSuccessMessage(message: string): Promise<void> {
    await this.assertText(this.successMessage, message);
  }

  async assertValidationError(field: string, message: string): Promise<void> {
    const fieldError = this.byTestId(`${field}-error`);
    await this.assertText(fieldError, message);
  }

  // ==================== Form Validation ====================

  async assertEmailValidation(): Promise<void> {
    await this.fillEmail('invalid-email');
    await this.clickSubmit();
    await this.assertValidationError('email', 'Please enter a valid email address');
  }

  async assertPasswordValidation(): Promise<void> {
    await this.fillPassword('123');
    await this.clickSubmit();
    await this.assertValidationError('password', 'Password must be at least 8 characters');
  }

  async assertRequiredFieldValidation(): Promise<void> {
    await this.clickSubmit();
    await this.assertValidationError('email', 'Email is required');
    await this.assertValidationError('password', 'Password is required');
  }

  // ==================== Helper Methods ====================

  private async waitForLoginComplete(): Promise<void> {
    await this.waitForUrl(/\/dashboard/);
    await this.waitForLoadingComplete();
  }

  private async handleGoogleOAuth(): Promise<void> {
    // Implementation for Google OAuth handling
    const googlePage = this.page.context().pages()[1];
    await googlePage.waitForLoadState();

    // Fill Google credentials (in real scenario, use test credentials)
    await googlePage.fill('input[type="email"]', process.env.GOOGLE_TEST_EMAIL!);
    await googlePage.click('#identifierNext');

    await googlePage.fill('input[type="password"]', process.env.GOOGLE_TEST_PASSWORD!);
    await googlePage.click('#passwordNext');

    // Wait for redirect back to application
    await this.waitForUrl(/\/dashboard/);
  }

  private async handleFacebookOAuth(): Promise<void> {
    // Implementation for Facebook OAuth handling
    const facebookPage = this.page.context().pages()[1];
    await facebookPage.waitForLoadState();

    // Fill Facebook credentials
    await facebookPage.fill('#email', process.env.FACEBOOK_TEST_EMAIL!);
    await facebookPage.fill('#pass', process.env.FACEBOOK_TEST_PASSWORD!);
    await facebookPage.click('#loginbutton');

    // Wait for redirect back to application
    await this.waitForUrl(/\/dashboard/);
  }

  // ==================== Data Methods ====================

  async getEmailValue(): Promise<string> {
    return await this.getElementValue(this.emailInput);
  }

  async getPasswordValue(): Promise<string> {
    return await this.getElementValue(this.passwordInput);
  }

  async isRememberMeChecked(): Promise<boolean> {
    return await this.rememberMeCheckbox.isChecked();
  }

  async getErrorMessage(): Promise<string> {
    return await this.getElementText(this.errorMessage);
  }

  // ==================== Form State Methods ====================

  async clearForm(): Promise<void> {
    await this.clearForm(this.loginForm);
  }

  async isFormValid(): Promise<boolean> {
    const errors = this.loginForm.locator('.error-message');
    const errorCount = await errors.count();
    return errorCount === 0;
  }

  async getFormData(): Promise<{ email: string; password: string; rememberMe: boolean }> {
    return {
      email: await this.getEmailValue(),
      password: await this.getPasswordValue(),
      rememberMe: await this.isRememberMeChecked()
    };
  }
}
```

### 10.5 Component-Based POM

#### HeaderComponent Example

```typescript
// src/pages/components/HeaderComponent.ts
import { BasePage } from '@pages/base/BasePage';

export class HeaderComponent extends BasePage {
  // ==================== Locators ====================

  readonly header = this.byTestId('header');
  readonly logo = this.byTestId('header-logo');
  readonly navigation = this.byTestId('header-navigation');
  readonly userMenu = this.byTestId('user-menu');
  readonly searchInput = this.byTestId('search-input');
  readonly searchButton = this.byTestId('search-button');
  readonly cartIcon = this.byTestId('cart-icon');
  readonly cartCount = this.byTestId('cart-count');
  readonly notificationsIcon = this.byTestId('notifications-icon');
  readonly notificationsCount = this.byTestId('notifications-count');

  // Navigation items
  readonly homeLink = this.byTestId('nav-home');
  readonly productsLink = this.byTestId('nav-products');
  readonly aboutLink = this.byTestId('nav-about');
  readonly contactLink = this.byTestId('nav-contact');

  // User menu items
  readonly profileLink = this.byTestId('user-profile');
  readonly settingsLink = this.byTestId('user-settings');
  readonly logoutLink = this.byTestId('user-logout');

  // ==================== Actions ====================

  async clickLogo(): Promise<void> {
    await this.click(this.logo);
  }

  async search(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  async clickCart(): Promise<void> {
    await this.click(this.cartIcon);
  }

  async clickNotifications(): Promise<void> {
    await this.click(this.notificationsIcon);
  }

  async openUserMenu(): Promise<void> {
    await this.click(this.userMenu);
  }

  async clickProfile(): Promise<void> {
    await this.openUserMenu();
    await this.click(this.profileLink);
  }

  async clickSettings(): Promise<void> {
    await this.openUserMenu();
    await this.click(this.settingsLink);
  }

  async logout(): Promise<void> {
    await this.openUserMenu();
    await this.click(this.logoutLink);
  }

  // Navigation actions
  async navigateToHome(): Promise<void> {
    await this.click(this.homeLink);
  }

  async navigateToProducts(): Promise<void> {
    await this.click(this.productsLink);
  }

  async navigateToAbout(): Promise<void> {
    await this.click(this.aboutLink);
  }

  async navigateToContact(): Promise<void> {
    await this.click(this.contactLink);
  }

  // ==================== Assertions ====================

  async assertHeaderVisible(): Promise<void> {
    await this.assertVisible(this.header);
  }

  async assertLogoVisible(): Promise<void> {
    await this.assertVisible(this.logo);
  }

  async assertNavigationVisible(): Promise<void> {
    await this.assertVisible(this.navigation);
  }

  async assertUserMenuVisible(): Promise<void> {
    await this.assertVisible(this.userMenu);
  }

  async assertCartCount(expectedCount: number): Promise<void> {
    await this.assertText(this.cartCount, expectedCount.toString());
  }

  async assertNotificationsCount(expectedCount: number): Promise<void> {
    await this.assertText(this.notificationsCount, expectedCount.toString());
  }

  // ==================== Helper Methods ====================

  async getCartCount(): Promise<number> {
    const countText = await this.getElementText(this.cartCount);
    return parseInt(countText) || 0;
  }

  async getNotificationsCount(): Promise<number> {
    const countText = await this.getElementText(this.notificationsCount);
    return parseInt(countText) || 0;
  }

  async isUserLoggedIn(): Promise<boolean> {
    return await this.userMenu.isVisible();
  }

  async getUserName(): Promise<string> {
    const userNameElement = this.userMenu.getByTestId('user-name');
    return await this.getElementText(userNameElement);
  }
}
```

### 10.6 Test Implementation with POM

#### Complete Test Example

```typescript
// tests/specs/auth/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/auth/LoginPage';
import { DashboardPage } from '@pages/dashboard/DashboardPage';
import { HeaderComponent } from '@pages/components/HeaderComponent';
import { TestDataGenerator } from '@utils/data/TestDataGenerator';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;
  let header: HeaderComponent;
  let testData: TestDataGenerator;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    header = new HeaderComponent(page);
    testData = new TestDataGenerator();

    await loginPage.goto();
  });

  test.describe('Valid Login Scenarios', () => {
    test('should login with valid credentials', async ({ page }) => {
      const user = testData.getValidUser();

      await loginPage.login(user.email, user.password);

      await expect(page).toHaveURL(/\/dashboard/);
      await expect(await header.isUserLoggedIn()).toBeTruthy();
      await expect(await header.getUserName()).toBe(user.name);
    });

    test('should login with remember me checked', async ({ page }) => {
      const user = testData.getValidUser();

      await loginPage.login(user.email, user.password, true);

      await expect(page).toHaveURL(/\/dashboard/);

      // Verify remember me functionality
      await page.reload();
      await expect(page).toHaveURL(/\/dashboard/);
    });

    test('should login with Google OAuth', async ({ page }) => {
      await loginPage.loginWithGoogle();

      await expect(page).toHaveURL(/\/dashboard/);
      await expect(await header.isUserLoggedIn()).toBeTruthy();
    });
  });

  test.describe('Invalid Login Scenarios', () => {
    test('should show error for invalid email', async () => {
      await loginPage.fillEmail('invalid-email');
      await loginPage.fillPassword('password123');
      await loginPage.clickSubmit();

      await loginPage.assertValidationError('email', 'Please enter a valid email address');
    });

    test('should show error for invalid password', async () => {
      await loginPage.fillEmail('user@example.com');
      await loginPage.fillPassword('123');
      await loginPage.clickSubmit();

      await loginPage.assertValidationError('password', 'Password must be at least 8 characters');
    });

    test('should show error for empty form', async () => {
      await loginPage.clickSubmit();

      await loginPage.assertValidationError('email', 'Email is required');
      await loginPage.assertValidationError('password', 'Password is required');
    });

    test('should show error for wrong credentials', async () => {
      await loginPage.login('wrong@example.com', 'wrongpassword');

      await loginPage.assertErrorMessage('Invalid email or password');
    });
  });

  test.describe('Navigation Scenarios', () => {
    test('should navigate to forgot password page', async ({ page }) => {
      await loginPage.clickForgotPassword();

      await expect(page).toHaveURL(/\/forgot-password/);
    });

    test('should navigate to register page', async ({ page }) => {
      await loginPage.clickRegister();

      await expect(page).toHaveURL(/\/register/);
    });
  });

  test.describe('Form State Scenarios', () => {
    test('should enable submit button when form is valid', async () => {
      await loginPage.fillEmail('user@example.com');
      await loginPage.fillPassword('password123');

      await loginPage.assertSubmitButtonEnabled();
    });

    test('should disable submit button when form is invalid', async () => {
      await loginPage.fillEmail('invalid');
      await loginPage.fillPassword('123');

      await loginPage.assertSubmitButtonDisabled();
    });

    test('should clear form when requested', async () => {
      await loginPage.fillEmail('user@example.com');
      await loginPage.fillPassword('password123');
      await loginPage.checkRememberMe();

      await loginPage.clearForm();

      const formData = await loginPage.getFormData();
      expect(formData.email).toBe('');
      expect(formData.password).toBe('');
      expect(formData.rememberMe).toBe(false);
    });
  });

  test.describe('Accessibility Scenarios', () => {
    test('should have proper ARIA labels', async () => {
      await loginPage.assertOnLoginPage();

      // Check for proper ARIA attributes
      await expect(loginPage.emailInput).toHaveAttribute('aria-label', 'Email address');
      await expect(loginPage.passwordInput).toHaveAttribute('aria-label', 'Password');
      await expect(loginPage.submitButton).toHaveAttribute('aria-label', 'Sign in');
    });

    test('should be keyboard navigable', async () => {
      await loginPage.emailInput.focus();
      await loginPage.page.keyboard.press('Tab');
      await expect(loginPage.passwordInput).toBeFocused();

      await loginPage.page.keyboard.press('Tab');
      await expect(loginPage.submitButton).toBeFocused();
    });
  });
});
```

---

# Part III — Playwright Test: Advanced Usage

## 10. Projects, Sharding, and Parallelism

- **Projects**: define browsers/devices.
- **Shards**: split a large suite by `--shard=1/3` etc.
- **Retries** with traces on retry.

### 10.1 Running in Parallel Across 3 Browsers

```bash
npx playwright test --project=chromium --project=firefox --project=webkit
```

### 10.2 Test Filtering

```bash
npx playwright test tests/dashboard --grep @smoke
```

## 11. Tracing, Screenshots, & Videos

- Enable trace on first retry, collect videos on failure, attach to Allure.

## 12. Network Control

```ts
await page.route('**/featureFlag', route => route.fulfill({ json: { enabled: true } }));
```

---

# Part IV — Cucumber BDD + Playwright

> Two mainstream approaches: (A) **@cucumber/cucumber** with Playwright directly, and (B) **playwright-bdd** which marries Cucumber feature files to Playwright Test runner. We'll use **playwright-bdd** for best reporter/fixtures synergy, and show a vanilla setup too.

## 13. Install Packages

```bash
npm i -D @cucumber/cucumber playwright-bdd ts-node
# For Allure later: npm i -D allure-playwright
```

## 14. Wiring Cucumber with Playwright (playwright-bdd)

### 14.1 Config

```ts
// bdd.config.ts
import { defineBddConfig } from 'playwright-bdd';

export default defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['features/step-definitions/**/*.ts'],
  outputDir: 'reports/bdd',
});
```

### 14.2 Hooking into Playwright Test

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';
import bdd from 'playwright-bdd';

const testDir = bdd.testDir();
export default defineConfig({ testDir, reporter: [['allure-playwright']] /* ...rest */ });
```

### 14.3 Steps & World

```ts
// features/step-definitions/login.steps.ts
import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

const { Given, When, Then } = createBdd();

Given('I am on the login page', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
});

When('I sign in as {string}/{string}', async ({ page }, user: string, pass: string) => {
  const login = new LoginPage(page);
  await login.signIn(user, pass);
});

Then('I should land on dashboard', async ({ page }) => {
  await expect(page).toHaveURL(/dashboard/);
});
```

### 14.4 Feature Example

```gherkin
Feature: Login
  As a valid user
  I want to sign in
  So that I can access the dashboard

  @smoke
  Scenario Outline: Successful login
    Given I am on the login page
    When I sign in as "<user>"/"<pass>"
    Then I should land on dashboard

    Examples:
      | user         | pass      |
      | demo@site.io | s3cret!   |
```

### 14.5 Vanilla Cucumber (optional)

- Use `@cucumber/cucumber` program with custom **World** that injects a Playwright `page` per scenario.

---

# Part V — Allure Reporting

## 15. Installation

```bash
npm i -D allure-playwright
# Allure CLI (node or jar)
npm i -D allure-commandline
```

## 16. Configure Reporter

```ts
// playwright.config.ts
reporter: [
  ['list'],
  ['allure-playwright', { outputFolder: 'reports/allure-results', detail: true }]
]
```

## 17. Generate & Serve Report

```bash
npx playwright test
npx allure generate reports/allure-results --clean -o reports/allure-report
npx allure open reports/allure-report
```

**Attach artifacts in steps** (optional):

```ts
import { test } from '@playwright/test';
import { allure } from 'allure-playwright';

test('attach', async ({ page }) => {
  await allure.step('Open', async () => { await page.goto('/'); });
});
```

---

# Part VI — Jenkins CI/CD with a Cross‑Platform Matrix

## 18. Jenkins Architecture for E2E

```
[ Developer ] -> push -> [ Git Repo ] -> [ Jenkins Master ] -> [ Linux Agent ]
                                                |-> [ Windows Agent ]
                                                |-> [ macOS Agent ]
```

### Flowchart: Pipeline Overview

```
+-----------------+      +----------------+      +-------------------+
|  Checkout Code  | -->  |  Install Deps  | -->  |  Run Unit/Lint    |
+-----------------+      +----------------+      +-------------------+
                                                      |
                                                      v
                                            +---------------------+
                                            |  E2E Matrix (3x3)  |
                                            |  OS x Browser      |
                                            +----------+---------+
                                                       |
                                                       v
                                            +---------------------+
                                            |  Collect Allure     |
                                            +----------+----------+
                                                       |
                                                       v
                                            +---------------------+
                                            |  Publish Artifacts  |
                                            +---------------------+
```

## 19. Jenkinsfile (Declarative) — Parallel 3×3 Matrix

- **Assumptions**: Agents labeled `linux`, `windows`, `mac`; Node 18+; browsers installed via `npx playwright install --with-deps` (Linux) and `npx playwright install` (Windows/macOS).

```groovy
pipeline {
  agent none
  options { timestamps() }
  environment {
    BASE_URL = credentials('app-base-url')
    API_URL = credentials('api-base-url')
    ADMIN_USER = credentials('admin-username')
    ADMIN_PASS = credentials('admin-password')
    USER_USER = credentials('user-username')
    USER_PASS = credentials('user-password')
  }
  stages {
    stage('Checkout') {
      agent { label 'linux' }
      steps {
        deleteDir()
        checkout scm
        stash name: 'src', includes: '**/*'
      }
    }

    stage('Install & Lint') {
      agent { label 'linux' }
      steps {
        unstash 'src'
        sh 'npm ci'
        sh 'npx playwright install --with-deps'
        sh 'npm run lint || true'
        stash name: 'node_modules', includes: 'node_modules/**'
      }
    }

    stage('E2E Matrix') {
      parallel {
        stage('Linux') {
          agent { label 'linux' }
          stages {
            stage('Chromium') { steps { unstash 'src'; unstash 'node_modules'; sh 'npx playwright test --project=chromium' } }
            stage('Firefox')  { steps { sh 'npx playwright test --project=firefox' } }
            stage('WebKit')   { steps { sh 'npx playwright test --project=webkit' } }
          }
          post { always { archiveArtifacts artifacts: 'reports/**', allowEmptyArchive: true; stash name: 'allure-linux', includes: 'reports/allure-results/**' } }
        }
        stage('Windows') {
          agent { label 'windows' }
          stages {
            stage('Setup')   { steps { bat 'npm ci && npx playwright install' } }
            stage('Chromium'){ steps { bat 'npx playwright test --project=chromium' } }
            stage('Firefox') { steps { bat 'npx playwright test --project=firefox' } }
            stage('WebKit')  { steps { bat 'npx playwright test --project=webkit' } }
          }
          post { always { archiveArtifacts artifacts: 'reports/**', allowEmptyArchive: true; stash name: 'allure-windows', includes: 'reports/allure-results/**' } }
        }
        stage('macOS') {
          agent { label 'mac' }
          stages {
            stage('Setup')   { steps { sh 'npm ci && npx playwright install' } }
            stage('Chromium'){ steps { sh 'npx playwright test --project=chromium' } }
            stage('Firefox') { steps { sh 'npx playwright test --project=firefox' } }
            stage('WebKit')  { steps { sh 'npx playwright test --project=webkit' } }
          }
          post { always { archiveArtifacts artifacts: 'reports/**', allowEmptyArchive: true; stash name: 'allure-mac', includes: 'reports/allure-results/**' } }
        }
      }
    }

    stage('Publish Allure') {
      agent { label 'linux' }
      steps {
        unstash 'allure-linux'
        unstash 'allure-windows'
        unstash 'allure-mac'
        sh 'npx allure generate reports/allure-results --clean -o reports/allure-report'
      }
      post {
        always {
          archiveArtifacts artifacts: 'reports/allure-report/**', allowEmptyArchive: true
          publishHTML(target: [allowMissing: true, keepAll: true, reportDir: 'reports/allure-report', reportFiles: 'index.html', reportName: 'Allure Report'])
        }
      }
    }
  }
  post { always { junit 'reports/**/*.xml' } }
}
```

**Notes**

- If your Jenkins doesn't have macOS/Windows agents, keep Linux and use Docker images for browsers.
- To optimize, change per‑browser stages into a **single** command: `npx playwright test` (all projects), but per‑browser stages make triage clearer.

---

# Part VII — Running at Scale: Sharding, Tagging, and Retry Strategy

## 20. Test Suite Organization

- Tags like `@smoke`, `@regression`, `@a11y` for BDD and Playwright Test `test.describe.configure({ mode: 'parallel' })` per suite.

## 21. Parallelism Patterns

- **Across browsers** via projects.
- **Across OS** via Jenkins parallel stages.
- **Within OS** via Playwright workers.

## 22. Flake Management

- Use network stubbing for unstable 3rd‑party calls.
- Prefer **test IDs**.
- Capture **trace** on retry, surface via Allure.

---

# Part VIII — Utilities & Best Practices

## 23. Robust Wait Patterns (Cheat Sheet)

```ts
await expect(locator).toBeVisible();           // visibility
await locator.first().click({ trial: true });  // actionability probe
await page.waitForResponse(/graphql/, r => r.status() === 200);
await page.waitForFunction(() => window.appReady === true);
```

## 24. Error Taxonomy & Triage Table

| Error                        | Likely Cause     | Fix                                  |
| ---------------------------- | ---------------- | ------------------------------------ |
| `Timeout 30000ms exceeded`   | Waits too long   | Tighten locators; add `expect` waits |
| `Element is not attached`    | DOM re-renders   | Re-query with fresh locator          |
| `Actionability check failed` | Covered/disabled | Wait for enabled/visible; scroll     |

## 25. Accessibility‑First Locators

- Prefer `getByRole` with `name`.
- Coordinate with devs to add `aria-label`/`data-testid`.

## 26. Test Data Strategies

- Seed via API preconditions.
- Snapshot environments per PR where possible.

---

# Part IX — End‑to‑End Example: From Local to Jenkins

## 27. End‑to‑End Commands

```bash
# Local all browsers
npx playwright test
# Only smoke
npx playwright test --grep @smoke
# BDD only (playwright-bdd)
npx playwright-bdd
```

## 28. Sample npm Scripts

```json
{
  "scripts": {
    "lint": "eslint .",
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:bdd": "playwright-bdd",
    "allure:gen": "allure generate reports/allure-results --clean -o reports/allure-report",
    "allure:open": "allure open reports/allure-report"
  }
}
```

---

# Part X — Reference Appendices

## A. Full Example Feature + Steps

*(see Section 14 for core snippets — expand with negative tests, outline examples, background, hooks)*

## B. Complete `playwright.config.ts` (POM + Allure)

*(see Section 4 with Allure reporter configured)*

## C. CI Environment Variables Checklist

- `BASE_URL`, `USER`, `PASS`, `ALLURE_HOME` (if needed), `CI`.

## D. Browser Matrix Table

| OS \ Browser | Chromium | Firefox | WebKit |
| ------------ | -------- | ------- | ------ |
| Linux        | ✅        | ✅       | ✅      |
| Windows      | ✅        | ✅       | ✅      |
| macOS        | ✅        | ✅       | ✅      |

## E. Folder Tree (Final)

```
.
├── features
│   ├── login
│   │   └── login.feature
│   ├── step-definitions
│   │   └── login.steps.ts
│   └── support
│       └── cucumber.ts
├── reports
│   ├── allure-results
│   └── allure-report
├── src
│   ├── pages
│   │   ├── BasePage.ts
│   │   └── LoginPage.ts
│   └── utils
│       └── apiClient.ts
├── tests
│   ├── dashboard.spec.ts
│   └── login.spec.ts
├── bdd.config.ts
├── playwright.config.ts
├── Jenkinsfile
├── package.json
└── tsconfig.json
```

---

# Final Checklist to Productionize

-

---

## Troubleshooting FAQ (Quick Hits)

- **WebKit on Linux fails** → Ensure `--with-deps` installation or use the official Playwright Docker image.
- **macOS agent missing browsers** → Run `npx playwright install` on that agent.
- **Allure report empty** → Confirm reporter output path and `allure generate` points to the same path.
- **Intermittent timeouts** → Audit locators, prefer `expect`-based waits; add network idleness checks.

---

**You're set.** Clone this structure, paste the configs, adjust URLs/creds, and you have a real, scalable Playwright + TypeScript framework with BDD, Allure, and Jenkins CI/CD across Linux, Windows, and macOS. Iterate by adding page objects and tagging suites.

---

# Part VII — Jenkins CI/CD Pipeline

## 22. Jenkins Pipeline Architecture

### 22.1 Jenkins Pipeline Overview

#### Pipeline Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Jenkins Pipeline Architecture                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Git Trigger   │    │  Webhook Event  │    │  Manual Trigger │        │
│  │                 │    │                 │    │                 │        │
│  └─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘        │
│            │                      │                      │                  │
│            └──────────────────────┼──────────────────────┘                  │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Jenkins Master                                 │    │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │    │
│  │  │ Pipeline Parser │  │  Job Scheduler  │  │  Agent Manager  │  │    │
│  │  │                 │  │                 │  │                 │  │    │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Agent Distribution                              │    │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐            │    │
│  │  │ Linux Agent │    │Windows Agent│    │ macOS Agent │            │    │
│  │  │             │    │             │    │             │            │    │
│  │  │ ┌─────────┐ │    │ ┌─────────┐ │    │ ┌─────────┐ │            │    │
│  │  │ │ Browser │ │    │ │ Browser │ │    │ │ Browser │ │            │    │
│  │  │ │ Tests   │ │    │ │ Tests   │ │    │ │ Tests   │ │            │    │
│  │  │ └─────────┘ │    │ └─────────┘ │    │ └─────────┘ │            │    │
│  │  └─────────────┘    └─────────────┘    └─────────────┘            │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Artifact Collection                              │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Test Results│  │ Screenshots │  │ Video Files │  │ Traces  │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Report Generation                               │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Allure      │  │ HTML        │  │ JUnit       │  │ Slack   │  │    │
│  │  │ Reports     │  │ Reports     │  │ Reports     │  │ Notify  │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 22.2 Pipeline Flow Diagram

#### Complete Pipeline Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Pipeline Execution Flow                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. Code Push/Trigger                                                      │
│     ┌─────────────────┐                                                    │
│     │ Git Repository  │                                                    │
│     │ (GitHub/GitLab) │                                                    │
│     └─────────┬───────┘                                                    │
│               │                                                            │
│  2. Jenkins Trigger                                                        │
│     ┌─────────────────┐                                                    │
│     │ Jenkins Master  │                                                    │
│     │ Pipeline Parser │                                                    │
│     └─────────┬───────┘                                                    │
│               │                                                            │
│  3. Environment Setup                                                      │
│     ┌─────────────────┐                                                    │
│     │ Checkout Code   │                                                    │
│     │ Install Dependencies │                                               │
│     │ Setup Browsers  │                                                    │
│     └─────────┬───────┘                                                    │
│               │                                                            │
│  4. Parallel Test Execution                                                │
│     ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐        │
│     │   Linux Agent   │  │ Windows Agent   │  │   macOS Agent   │        │
│     │                 │  │                 │  │                 │        │
│     │ ┌─────────────┐ │  │ ┌─────────────┐ │  │ ┌─────────────┐ │        │
│     │ │ Chromium    │ │  │ │ Chromium    │ │  │ │ Chromium    │ │        │
│     │ │ Firefox     │ │  │ │ Firefox     │ │  │ │ Firefox     │ │        │
│     │ │ WebKit      │ │  │ │ WebKit      │ │  │ │ WebKit      │ │        │
│     │ └─────────────┘ │  │ └─────────────┘ │  │ └─────────────┘ │        │
│     └─────────────────┘  └─────────────────┘  └─────────────────┘        │
│               │                      │                      │              │
│  5. Artifact Collection                                                │
│     ┌─────────────────────────────────────────────────────────────────┐    │
│     │ Collect Test Results, Screenshots, Videos, Traces            │    │
│     └─────────────────┬─────────────────────────────────────────────┘    │
│                       │                                                 │
│  6. Report Generation                                                   │
│     ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐      │
│     │ Allure Report   │  │ HTML Report     │  │ JUnit Report    │      │
│     └─────────────────┘  └─────────────────┘  └─────────────────┘      │
│                       │                                                 │
│  7. Notification                                                       │
│     ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐      │
│     │ Slack Alert     │  │ Email Alert     │  │ Dashboard Update│      │
│     └─────────────────┘  └─────────────────┘  └─────────────────┘      │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 22.3 Jenkins Configuration

#### Jenkinsfile Structure

```groovy
// Jenkinsfile
pipeline {
    agent none

    options {
        timestamps()
        timeout(time: 2, unit: 'HOURS')
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        // Base URLs
        BASE_URL = credentials('app-base-url')
        API_URL = credentials('api-base-url')

        // Test credentials
        ADMIN_USER = credentials('admin-username')
        ADMIN_PASS = credentials('admin-password')
        USER_USER = credentials('user-username')
        USER_PASS = credentials('user-password')

        // CI/CD flags
        CI = 'true'
        NODE_ENV = 'test'

        // Test configuration
        TEST_TIMEOUT = '30000'
        RETRY_COUNT = '2'
        WORKERS = '8'

        // Report paths
        ALLURE_RESULTS = 'reports/allure-results'
        ALLURE_REPORT = 'reports/allure-report'
        HTML_REPORT = 'reports/html'
        JUNIT_REPORT = 'reports/junit.xml'
    }

    triggers {
        // Git webhook trigger
        GenericTrigger(
            genericVariables: [
                [key: 'ref', value: '$.ref'],
                [key: 'repository', value: '$.repository.name'],
                [key: 'commit', value: '$.head_commit.id']
            ],
            causeString: 'Triggered by $ref',
            token: 'your-webhook-token'
        )
    }

    stages {
        stage('Checkout & Setup') {
            agent { label 'linux' }
            steps {
                script {
                    // Checkout code
                    checkout scm

                    // Setup environment
                    sh '''
                        echo "Setting up environment..."
                        node --version
                        npm --version

                        # Install dependencies
                        npm ci

                        # Install Playwright browsers
                        npx playwright install --with-deps

                        # Create necessary directories
                        mkdir -p reports/allure-results
                        mkdir -p reports/html
                        mkdir -p reports/screenshots
                        mkdir -p reports/videos
                        mkdir -p reports/traces
                    '''

                    // Stash artifacts for other agents
                    stash name: 'source-code', includes: '**/*'
                    stash name: 'node-modules', includes: 'node_modules/**'
                }
            }
            post {
                always {
                    script {
                        // Archive setup logs
                        archiveArtifacts artifacts: 'npm-debug.log*,yarn-debug.log*,yarn-error.log*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Lint & Security') {
            agent { label 'linux' }
            steps {
                script {
                    unstash 'source-code'
                    unstash 'node-modules'

                    sh '''
                        echo "Running linting and security checks..."

                        # Run ESLint
                        npm run lint || true

                        # Run security audit
                        npm audit --audit-level=moderate || true

                        # Run TypeScript compilation check
                        npx tsc --noEmit

                        # Run Prettier check
                        npx prettier --check "src/**/*.{ts,js}" "tests/**/*.{ts,js}" || true
                    '''
                }
            }
            post {
                always {
                    script {
                        // Archive linting results
                        archiveArtifacts artifacts: 'eslint-report.xml,security-audit.json', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Unit Tests') {
            agent { label 'linux' }
            steps {
                script {
                    unstash 'source-code'
                    unstash 'node-modules'

                    sh '''
                        echo "Running unit tests..."

                        # Run Jest unit tests
                        npm run test:unit -- --coverage --watchAll=false

                        # Generate coverage report
                        npm run test:coverage
                    '''
                }
            }
            post {
                always {
                    script {
                        // Publish coverage report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'coverage/lcov-report',
                            reportFiles: 'index.html',
                            reportName: 'Unit Test Coverage'
                        ])

                        // Archive coverage artifacts
                        archiveArtifacts artifacts: 'coverage/**/*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('E2E Test Matrix') {
            parallel {
                stage('Linux Tests') {
                    agent { label 'linux' }
                    stages {
                        stage('Linux Chromium') {
                            steps {
                                script {
                                    unstash 'source-code'
                                    unstash 'node-modules'

                                    sh '''
                                        echo "Running Linux Chromium tests..."
                                        npx playwright test --project=chromium --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        // Archive test artifacts
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'linux-allure-results', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Linux Firefox') {
                            steps {
                                script {
                                    sh '''
                                        echo "Running Linux Firefox tests..."
                                        npx playwright test --project=firefox --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'linux-firefox-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Linux WebKit') {
                            steps {
                                script {
                                    sh '''
                                        echo "Running Linux WebKit tests..."
                                        npx playwright test --project=webkit --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'linux-webkit-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }
                    }
                }

                stage('Windows Tests') {
                    agent { label 'windows' }
                    stages {
                        stage('Windows Setup') {
                            steps {
                                script {
                                    unstash 'source-code'

                                    bat '''
                                        echo Setting up Windows environment...
                                        npm ci
                                        npx playwright install
                                    '''

                                    stash name: 'windows-node-modules', includes: 'node_modules/**'
                                }
                            }
                        }

                        stage('Windows Chromium') {
                            steps {
                                script {
                                    unstash 'windows-node-modules'

                                    bat '''
                                        echo Running Windows Chromium tests...
                                        npx playwright test --project=chromium --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'windows-allure-results', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Windows Firefox') {
                            steps {
                                script {
                                    bat '''
                                        echo Running Windows Firefox tests...
                                        npx playwright test --project=firefox --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'windows-firefox-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Windows WebKit') {
                            steps {
                                script {
                                    bat '''
                                        echo Running Windows WebKit tests...
                                        npx playwright test --project=webkit --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'windows-webkit-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }
                    }
                }

                stage('macOS Tests') {
                    agent { label 'mac' }
                    stages {
                        stage('macOS Setup') {
                            steps {
                                script {
                                    unstash 'source-code'

                                    sh '''
                                        echo Setting up macOS environment...
                                        npm ci
                                        npx playwright install
                                    '''

                                    stash name: 'macos-node-modules', includes: 'node_modules/**'
                                }
                            }
                        }

                        stage('macOS Chromium') {
                            steps {
                                script {
                                    unstash 'macos-node-modules'

                                    sh '''
                                        echo Running macOS Chromium tests...
                                        npx playwright test --project=chromium --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'macos-allure-results', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('macOS Firefox') {
                            steps {
                                script {
                                    sh '''
                                        echo Running macOS Firefox tests...
                                        npx playwright test --project=firefox --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'macos-firefox-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('macOS WebKit') {
                            steps {
                                script {
                                    sh '''
                                        echo Running macOS WebKit tests...
                                        npx playwright test --project=webkit --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'macos-webkit-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        stage('Generate Reports') {
            agent { label 'linux' }
            steps {
                script {
                    // Collect Allure results from all platforms
                    unstash 'linux-allure-results'
                    unstash 'linux-firefox-allure'
                    unstash 'linux-webkit-allure'
                    unstash 'windows-allure-results'
                    unstash 'windows-firefox-allure'
                    unstash 'windows-webkit-allure'
                    unstash 'macos-allure-results'
                    unstash 'macos-firefox-allure'
                    unstash 'macos-webkit-allure'

                    sh '''
                        echo "Generating comprehensive reports..."

                        # Generate Allure report
                        npx allure generate reports/allure-results --clean -o reports/allure-report

                        # Generate HTML report
                        npx playwright show-report reports/html

                        # Generate JUnit report
                        echo "JUnit report generated"
                    '''
                }
            }
            post {
                always {
                    script {
                        // Publish Allure report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'reports/allure-report',
                            reportFiles: 'index.html',
                            reportName: 'Allure Test Report'
                        ])

                        // Publish HTML report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'reports/html',
                            reportFiles: 'index.html',
                            reportName: 'Playwright HTML Report'
                        ])

                        // Archive all reports
                        archiveArtifacts artifacts: 'reports/**/*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Performance Analysis') {
            agent { label 'linux' }
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    sh '''
                        echo "Running performance analysis..."

                        # Analyze test execution times
                        npm run test:performance

                        # Generate performance report
                        npm run report:performance
                    '''
                }
            }
            post {
                always {
                    script {
                        // Publish performance report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'reports/performance',
                            reportFiles: 'index.html',
                            reportName: 'Performance Report'
                        ])

                        archiveArtifacts artifacts: 'reports/performance/**/*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Security Scan') {
            agent { label 'linux' }
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    sh '''
                        echo "Running security scans..."

                        # Run OWASP ZAP security scan
                        npm run security:scan

                        # Run dependency vulnerability scan
                        npm audit --audit-level=high

                        # Run SAST scan
                        npm run security:sast
                    '''
                }
            }
            post {
                always {
                    script {
                        // Archive security reports
                        archiveArtifacts artifacts: 'reports/security/**/*', allowEmptyArchive: true
                    }
                }
            }
        }
    }

    post {
        always {
            script {
                // Clean up workspace
                cleanWs()
            }
        }

        success {
            script {
                // Send success notification
                emailext (
                    subject: "✅ Pipeline Succeeded: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                    body: """
                        <h2>Pipeline Success</h2>
                        <p><strong>Job:</strong> ${env.JOB_NAME}</p>
                        <p><strong>Build:</strong> #${env.BUILD_NUMBER}</p>
                        <p><strong>Branch:</strong> ${env.GIT_BRANCH}</p>
                        <p><strong>Commit:</strong> ${env.GIT_COMMIT}</p>
                        <p><strong>Duration:</strong> ${currentBuild.durationString}</p>
                        <p><strong>Console:</strong> <a href="${env.BUILD_URL}">View Build</a></p>
                        <p><strong>Allure Report:</strong> <a href="${env.BUILD_URL}allure/">View Report</a></p>
                    """,
                    recipientProviders: [[$class: 'DevelopersRecipientProvider']]
                )

                // Slack notification
                slackSend(
                    channel: '#test-automation',
                    color: 'good',
                    message: "✅ Pipeline Succeeded: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                    attachments: [
                        [
                            title: 'Build Details',
                            titleLink: env.BUILD_URL,
                            fields: [
                                [title: 'Branch', value: env.GIT_BRANCH, short: true],
                                [title: 'Commit', value: env.GIT_COMMIT.take(8), short: true],
                                [title: 'Duration', value: currentBuild.durationString, short: true],
                                [title: 'Allure Report', value: "${env.BUILD_URL}allure/", short: true]
                            ]
                        ]
                    ]
                )
            }
        }

        failure {
            script {
                // Send failure notification
                emailext (
                    subject: "❌ Pipeline Failed: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                    body: """
                        <h2>Pipeline Failure</h2>
                        <p><strong>Job:</strong> ${env.JOB_NAME}</p>
                        <p><strong>Build:</strong> #${env.BUILD_NUMBER}</p>
                        <p><strong>Branch:</strong> ${env.GIT_BRANCH}</p>
                        <p><strong>Commit:</strong> ${env.GIT_COMMIT}</p>
                        <p><strong>Duration:</strong> ${currentBuild.durationString}</p>
                        <p><strong>Console:</strong> <a href="${env.BUILD_URL}">View Build</a></p>
                        <p><strong>Allure Report:</strong> <a href="${env.BUILD_URL}allure/">View Report</a></p>
                    """,
                    recipientProviders: [[$class: 'DevelopersRecipientProvider']]
                )

                // Slack notification
                slackSend(
                    channel: '#test-automation',
                    color: 'danger',
                    message: "❌ Pipeline Failed: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                    attachments: [
                        [
                            title: 'Build Details',
                            titleLink: env.BUILD_URL,
                            fields: [
                                [title: 'Branch', value: env.GIT_BRANCH, short: true],
                                [title: 'Commit', value: env.GIT_COMMIT.take(8), short: true],
                                [title: 'Duration', value: currentBuild.durationString, short: true],
                                [title: 'Allure Report', value: "${env.BUILD_URL}allure/", short: true]
                            ]
                        ]
                    ]
                )
            }
        }

        unstable {
            script {
                // Send unstable notification
                slackSend(
                    channel: '#test-automation',
                    color: 'warning',
                    message: "⚠️ Pipeline Unstable: ${env.JOB_NAME} #${env.BUILD_NUMBER}"
                )
            }
        }
    }
}
```

## 23. Cross-Platform Matrix Strategy

### 23.1 Platform Matrix Configuration

#### Matrix Configuration Table

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Cross-Platform Test Matrix                         │
├─────────────────────────────────────────────────────────────────────────────┤
│  Platform │ Browser   │ Agent Label │ Node Version │ Browser Version     │
├───────────┼───────────┼─────────────┼──────────────┼────────────────────┤
│  Linux    │ Chromium  │ linux       │ 18.x         │ Latest              │
│  Linux    │ Firefox   │ linux       │ 18.x         │ Latest              │
│  Linux    │ WebKit    │ linux       │ 18.x         │ Latest              │
│  Windows  │ Chromium  │ windows     │ 18.x         │ Latest              │
│  Windows  │ Firefox   │ windows     │ 18.x         │ Latest              │
│  Windows  │ WebKit    │ windows     │ 18.x         │ Latest              │
│  macOS    │ Chromium  │ mac         │ 18.x         │ Latest              │
│  macOS    │ Firefox   │ mac         │ 18.x         │ Latest              │
│  macOS    │ WebKit    │ mac         │ 18.x         │ Latest              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 23.2 Agent Configuration

#### Linux Agent Setup

```bash
#!/bin/bash
# linux-agent-setup.sh

# Update system
sudo apt-get update
sudo apt-get upgrade -y

# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install required dependencies
sudo apt-get install -y \
    libgtk-3-0 \
    libgbm1 \
    libasound2 \
    libxcomposite1 \
    libxrandr2 \
    libxss1 \
    libxtst6 \
    libdrm2 \
    libxkbcommon0 \
    libatk-bridge2.0-0 \
    libxdamage1 \
    libxfixes3 \
    libxrandr2 \
    libgbm1 \
    libpango-1.0-0 \
    libcairo2 \
    libatspi2.0-0 \
    libgtk-3-0 \
    libgdk-pixbuf2.0-0

# Install Docker (optional for containerized tests)
sudo apt-get install -y docker.io
sudo usermod -aG docker $USER

# Install Jenkins agent
wget http://jenkins-master:8080/jnlpJars/agent.jar
java -jar agent.jar -jnlpUrl http://jenkins-master:8080/computer/linux-agent/slave-agent.jnlp -secret <secret>

# Setup workspace
mkdir -p /var/lib/jenkins/workspace
chown -R jenkins:jenkins /var/lib/jenkins/workspace
```

#### Windows Agent Setup

```powershell
# windows-agent-setup.ps1

# Install Chocolatey
Set-ExecutionPolicy Bypass -Scope Process -Force
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install Node.js
choco install nodejs --version=18.19.0 -y

# Install Git
choco install git -y

# Install Visual Studio Build Tools
choco install visualstudio2019buildtools -y
choco install visualstudio2019-workload-vctools -y

# Install Jenkins agent
$jenkinsUrl = "http://jenkins-master:8080"
$agentName = "windows-agent"
$secret = "<secret>"

# Download agent.jar
Invoke-WebRequest -Uri "$jenkinsUrl/jnlpJars/agent.jar" -OutFile "agent.jar"

# Start agent
java -jar agent.jar -jnlpUrl "$jenkinsUrl/computer/$agentName/slave-agent.jnlp" -secret $secret
```

#### macOS Agent Setup

```bash
#!/bin/bash
# macos-agent-setup.sh

# Install Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node@18

# Install Xcode Command Line Tools
xcode-select --install

# Install Jenkins agent
curl -O http://jenkins-master:8080/jnlpJars/agent.jar
java -jar agent.jar -jnlpUrl http://jenkins-master:8080/computer/macos-agent/slave-agent.jnlp -secret <secret>

# Setup workspace
sudo mkdir -p /var/lib/jenkins/workspace
sudo chown -R jenkins:staff /var/lib/jenkins/workspace
```

### 23.3 Docker-Based Matrix Strategy

#### Docker Compose Configuration

```yaml
# docker-compose.yml
version: '3.8'

services:
  jenkins-master:
    image: jenkins/jenkins:lts
    container_name: jenkins-master
    ports:
      - "8080:8080"
      - "50000:50000"
    volumes:
      - jenkins_home:/var/jenkins_home
      - /var/run/docker.sock:/var/run/docker.sock
    environment:
      - JENKINS_OPTS=--httpPort=8080
    networks:
      - jenkins-network

  linux-agent:
    image: node:18-bullseye
    container_name: linux-agent
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - workspace:/var/lib/jenkins/workspace
    environment:
      - JENKINS_URL=http://jenkins-master:8080
      - AGENT_NAME=linux-agent
      - AGENT_SECRET=<secret>
    command: >
      sh -c "
        apt-get update && apt-get install -y openjdk-11-jdk wget &&
        wget $JENKINS_URL/jnlpJars/agent.jar &&
        java -jar agent.jar -jnlpUrl $JENKINS_URL/computer/$AGENT_NAME/slave-agent.jnlp -secret $AGENT_SECRET
      "
    networks:
      - jenkins-network
    depends_on:
      - jenkins-master

  windows-agent:
    image: mcr.microsoft.com/windows/servercore:ltsc2019
    container_name: windows-agent
    volumes:
      - workspace:/var/lib/jenkins/workspace
    environment:
      - JENKINS_URL=http://jenkins-master:8080
      - AGENT_NAME=windows-agent
      - AGENT_SECRET=<secret>
    command: >
      powershell -Command "
        Invoke-WebRequest -Uri '$env:JENKINS_URL/jnlpJars/agent.jar' -OutFile 'agent.jar';
        java -jar agent.jar -jnlpUrl '$env:JENKINS_URL/computer/$env:AGENT_NAME/slave-agent.jnlp' -secret $env:AGENT_SECRET
      "
    networks:
      - jenkins-network
    depends_on:
      - jenkins-master

volumes:
  jenkins_home:
  workspace:

networks:
  jenkins-network:
    driver: bridge
```

#### Dockerfile for Test Environment

```dockerfile
# Dockerfile.test-env
FROM node:18-bullseye

# Install system dependencies
RUN apt-get update && apt-get install -y \
    libgtk-3-0 \
    libgbm1 \
    libasound2 \
    libxcomposite1 \
    libxrandr2 \
    libxss1 \
    libxtst6 \
    libdrm2 \
    libxkbcommon0 \
    libatk-bridge2.0-0 \
    libxdamage1 \
    libxfixes3 \
    libxrandr2 \
    libgbm1 \
    libpango-1.0-0 \
    libcairo2 \
    libatspi2.0-0 \
    libgtk-3-0 \
    libgdk-pixbuf2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Install Playwright browsers
RUN npx playwright install --with-deps

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port for test server
EXPOSE 3000

# Default command
CMD ["npm", "run", "test"]
```

### 23.4 Advanced Matrix Patterns

#### Conditional Matrix Execution

```groovy
// Jenkinsfile with conditional matrix
pipeline {
    agent none

    environment {
        MATRIX_CONFIG = [
            linux: [
                browsers: ['chromium', 'firefox', 'webkit'],
                agents: ['linux-agent-1', 'linux-agent-2']
            ],
            windows: [
                browsers: ['chromium', 'firefox'],
                agents: ['windows-agent-1']
            ],
            macos: [
                browsers: ['chromium', 'webkit'],
                agents: ['macos-agent-1']
            ]
        ]
    }

    stages {
        stage('Matrix Test') {
            parallel {
                stage('Linux Matrix') {
                    agent { label 'linux' }
                    when {
                        anyOf {
                            branch 'main'
                            branch 'develop'
                            changeRequest()
                        }
                    }
                    stages {
                        stage('Linux Chromium') {
                            steps {
                                script {
                                    unstash 'source-code'
                                    unstash 'node-modules'

                                    sh '''
                                        echo "Running Linux Chromium tests..."
                                        npx playwright test --project=chromium
                                    '''
                                }
                            }
                        }

                        stage('Linux Firefox') {
                            steps {
                                script {
                                    sh '''
                                        echo "Running Linux Firefox tests..."
                                        npx playwright test --project=firefox
                                    '''
                                }
                            }
                        }

                        stage('Linux WebKit') {
                            steps {
                                script {
                                    sh '''
                                        echo "Running Linux WebKit tests..."
                                        npx playwright test --project=webkit
                                    '''
                                }
                            }
                        }
                    }
                }

                stage('Windows Matrix') {
                    agent { label 'windows' }
                    when {
                        anyOf {
                            branch 'main'
                            changeRequest()
                        }
                    }
                    stages {
                        stage('Windows Chromium') {
                            steps {
                                script {
                                    unstash 'source-code'
                                    unstash 'node-modules'

                                    bat '''
                                        echo Running Windows Chromium tests...
                                        npx playwright test --project=chromium
                                    '''
                                }
                            }
                        }

                        stage('Windows Firefox') {
                            steps {
                                script {
                                    bat '''
                                        echo Running Windows Firefox tests...
                                        npx playwright test --project=firefox
                                    '''
                                }
                            }
                        }
                    }
                }

                stage('macOS Matrix') {
                    agent { label 'mac' }
                    when {
                        anyOf {
                            branch 'main'
                            changeRequest()
                        }
                    }
                    stages {
                        stage('macOS Chromium') {
                            steps {
                                script {
                                    unstash 'source-code'
                                    unstash 'node-modules'

                                    sh '''
                                        echo Running macOS Chromium tests...
                                        npx playwright test --project=chromium
                                    '''
                                }
                            }
                        }

                        stage('macOS WebKit') {
                            steps {
                                script {
                                    sh '''
                                        echo Running macOS WebKit tests...
                                        npx playwright test --project=webkit
                                    '''
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
```

#### Dynamic Matrix Generation

```groovy
// Jenkinsfile with dynamic matrix
pipeline {
    agent none

    environment {
        // Dynamic matrix configuration
        MATRIX_CONFIG = [
            platforms: ['linux', 'windows', 'macos'],
            browsers: ['chromium', 'firefox', 'webkit'],
            testSuites: ['smoke', 'regression', 'e2e']
        ]
    }

    stages {
        stage('Generate Matrix') {
            agent { label 'linux' }
            steps {
                script {
                    // Generate matrix combinations
                    def matrix = []

                    for (platform in env.MATRIX_CONFIG.platforms.split(',')) {
                        for (browser in env.MATRIX_CONFIG.browsers.split(',')) {
                            for (suite in env.MATRIX_CONFIG.testSuites.split(',')) {
                                matrix.add([
                                    platform: platform.trim(),
                                    browser: browser.trim(),
                                    suite: suite.trim()
                                ])
                            }
                        }
                    }

                    // Store matrix for later use
                    env.MATRIX_COMBINATIONS = matrix

                    echo "Generated ${matrix.size()} matrix combinations"
                }
            }
        }

        stage('Execute Matrix') {
            parallel env.MATRIX_COMBINATIONS.collect { combination ->
                "Test-${combination.platform}-${combination.browser}-${combination.suite}"
            }
            stages {
                stage('Setup') {
                    agent { label combination.platform }
                    steps {
                        script {
                            unstash 'source-code'
                            unstash 'node-modules'

                            // Platform-specific setup
                            if (combination.platform == 'windows') {
                                bat '''
                                    echo Setting up Windows environment...
                                    npx playwright install
                                '''
                            } else {
                                sh '''
                                    echo Setting up ${combination.platform} environment...
                                    npx playwright install
                                '''
                            }
                        }
                    }
                }

                stage('Execute Tests') {
                    agent { label combination.platform }
                    steps {
                        script {
                            def command = "npx playwright test --project=${combination.browser} --grep @${combination.suite}"

                            if (combination.platform == 'windows') {
                                bat command
                            } else {
                                sh command
                            }
                        }
                    }
                    post {
                        always {
                            script {
                                // Archive results
                                archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                stash name: "results-${combination.platform}-${combination.browser}-${combination.suite}", includes: 'reports/allure-results/**'
                            }
                        }
                    }
                }
            }
        }
    }
}
```

---

# Appendices

## Appendix A: Complete Configuration Files

### A.1 Complete Playwright Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import path from 'path';

export default defineConfig({
  // Test discovery
  testDir: './tests',
  testMatch: /.*\.(spec|test)\.(js|ts)/,

  // Global timeouts
  timeout: 30_000,
  expect: { 
    timeout: 5_000,
    toMatchSnapshot: { threshold: 0.2 }
  },

  // Parallel execution
  fullyParallel: true,
  workers: process.env.CI ? 8 : undefined,
  retries: process.env.CI ? 2 : 0,

  // Reporter configuration
  reporter: [
    ['list'],
    ['html', { 
      outputFolder: 'reports/html',
      open: 'never'
    }],
    ['allure-playwright', {
      outputFolder: 'reports/allure-results',
      detail: true,
      suiteTitle: false
    }],
    ['junit', {
      outputFile: 'reports/junit.xml'
    }],
    ['json', {
      outputFile: 'reports/test-results.json'
    }]
  ],

  // Global test setup
  use: {
    // Base configuration
    baseURL: process.env.BASE_URL || 'https://example.com',
    headless: process.env.HEADLESS !== 'false',
    viewport: { width: 1920, height: 1080 },

    // Media handling
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',

    // Performance
    launchOptions: {
      slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0
    },

    // Network
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9'
    },

    // Browser context
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'America/New_York'
  },

  // Browser projects
  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--disable-dev-shm-usage'
          ]
        }
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        firefoxUserPrefs: {
          'dom.webdriver.enabled': false,
          'network.http.connection-timeout': 30000
        }
      },
    },
    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        userAgent: 'Custom WebKit User Agent'
      },
    },

    // Mobile browsers
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
    },

    // Tablet browsers
    {
      name: 'tablet',
      use: { ...devices['iPad Pro'] },
    },

    // Performance testing
    {
      name: 'performance',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--disable-gpu', '--disable-dev-shm-usage']
        }
      },
      testMatch: /.*\.performance\.spec\.ts/
    },

    // Visual testing
    {
      name: 'visual',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 }
      },
      testMatch: /.*\.visual\.spec\.ts/
    }
  ],

  // Global setup and teardown
  globalSetup: require.resolve('./src/support/global-setup.ts'),
  globalTeardown: require.resolve('./src/support/global-teardown.ts'),

  // Web server for component testing
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },

  // Path mapping
  pathMapping: {
    '@': path.join(__dirname, 'src'),
    '@pages': path.join(__dirname, 'src/pages'),
    '@utils': path.join(__dirname, 'src/utils'),
    '@support': path.join(__dirname, 'src/support'),
  }
});
```

### A.2 TypeScript Configuration

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022", "DOM"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "types": ["node", "@playwright/test"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@pages/*": ["src/pages/*"],
      "@utils/*": ["src/utils/*"],
      "@support/*": ["src/support/*"],
      "@config/*": ["src/config/*"],
      "@api/*": ["src/api/*"]
    },
    "allowSyntheticDefaultImports": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "noImplicitAny": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noUncheckedIndexedAccess": true
  },
  "include": [
    "src/**/*",
    "tests/**/*",
    "features/**/*",
    "support/**/*",
    "playwright.config.ts",
    "bdd.config.ts"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "reports",
    "coverage",
    "*.d.ts"
  ]
}
```

### A.3 Package.json Configuration

```json
// package.json
{
  "name": "playwright-typescript-framework",
  "version": "1.0.0",
  "description": "Complete Playwright + TypeScript automation framework with CI/CD",
  "main": "index.js",
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:ui": "playwright test --ui",
    "test:smoke": "playwright test --grep @smoke",
    "test:regression": "playwright test --grep @regression",
    "test:e2e": "playwright test --grep @e2e",
    "test:api": "playwright test --grep @api",
    "test:performance": "playwright test --config=playwright.config.performance.ts",
    "test:visual": "playwright test --config=playwright.config.visual.ts",
    "test:bdd": "playwright-bdd",
    "test:all": "npm run test && npm run test:performance && npm run test:visual",
    "lint": "eslint . --ext .ts,.js",
    "lint:fix": "eslint . --ext .ts,.js --fix",
    "format": "prettier --write \"**/*.{ts,js,json,md}\"",
    "format:check": "prettier --check \"**/*.{ts,js,json,md}\"",
    "type-check": "tsc --noEmit",
    "build": "tsc",
    "clean": "rimraf dist reports coverage",
    "install:browsers": "playwright install",
    "install:browsers-deps": "playwright install --with-deps",
    "codegen": "playwright codegen",
    "show-report": "playwright show-report",
    "allure:generate": "allure generate reports/allure-results --clean -o reports/allure-report",
    "allure:open": "allure open reports/allure-report",
    "allure:serve": "allure serve reports/allure-results",
    "report:coverage": "npm run test -- --reporter=html",
    "report:junit": "npm run test -- --reporter=junit",
    "report:json": "npm run test -- --reporter=json",
    "ci:setup": "npm ci && npm run install:browsers-deps",
    "ci:test": "npm run test:all",
    "ci:report": "npm run allure:generate",
    "docker:build": "docker build -t playwright-tests .",
    "docker:run": "docker run --rm playwright-tests",
    "docker:test": "docker-compose up --abort-on-container-exit"
  },
  "keywords": [
    "playwright",
    "typescript",
    "automation",
    "testing",
    "e2e",
    "bdd",
    "ci-cd"
  ],
  "author": "Your Name",
  "license": "MIT",
  "devDependencies": {
    "@playwright/test": "^1.40.0",
    "@types/node": "^20.0.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "allure-commandline": "^2.24.0",
    "allure-playwright": "^2.11.0",
    "eslint": "^8.0.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-plugin-prettier": "^5.0.0",
    "prettier": "^3.0.0",
    "rimraf": "^5.0.0",
    "typescript": "^5.0.0"
  },
  "dependencies": {
    "@cucumber/cucumber": "^10.0.0",
    "playwright-bdd": "^1.0.0",
    "dotenv": "^16.0.0",
    "pixelmatch": "^5.3.0",
    "pngjs": "^7.0.0",
    "lighthouse": "^11.0.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  },
  "browserslist": [
    "> 1%",
    "last 2 versions",
    "not dead"
  ]
}
```

### A.4 ESLint Configuration

```json
// .eslintrc.json
{
  "env": {
    "browser": true,
    "es2022": true,
    "node": true
  },
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module",
    "project": "./tsconfig.json"
  },
  "plugins": ["@typescript-eslint", "prettier"],
  "rules": {
    "prettier/prettier": "error",
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-non-null-assertion": "warn",
    "@typescript-eslint/prefer-const": "error",
    "@typescript-eslint/no-var-requires": "error",
    "no-console": "warn",
    "no-debugger": "error",
    "prefer-const": "error",
    "no-var": "error"
  },
  "overrides": [
    {
      "files": ["tests/**/*.ts", "src/**/*.ts"],
      "rules": {
        "@typescript-eslint/no-explicit-any": "off",
        "no-console": "off"
      }
    }
  ]
}
```

### A.5 Prettier Configuration

```json
// .prettierrc.json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "bracketSameLine": false,
  "arrowParens": "avoid",
  "endOfLine": "lf",
  "quoteProps": "as-needed",
  "jsxSingleQuote": false,
  "proseWrap": "preserve"
}
```

## Appendix B: Troubleshooting Guide

### B.1 Common Issues and Solutions

#### Browser Installation Issues

```bash
# Issue: Browsers not installing properly
# Solution: Install with dependencies
npx playwright install --with-deps

# Issue: Permission denied on Linux
# Solution: Use sudo or fix permissions
sudo npx playwright install --with-deps

# Issue: WebKit not working on Linux
# Solution: Install additional dependencies
sudo apt-get install -y \
  libwoff1 \
  libopus0 \
  libwebp7 \
  libwebpdemux2 \
  libenchant1c2a \
  libgudev-1.0-0 \
  libsecret-1-0 \
  libhyphen0 \
  libgdk-pixbuf2.0-0 \
  libegl1-mesa \
  libxcomposite1 \
  libatspi2.0-0 \
  libatk-bridge2.0-0 \
  libepoxy0 \
  libgtk-3-0 \
  libharfbuzz-icu0
```

#### Network Issues

```typescript
// Issue: Tests failing due to network timeouts
// Solution: Increase timeouts and add retry logic
export default defineConfig({
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    // Add network timeout
    navigationTimeout: 30000,
    actionTimeout: 10000,
  }
});

// Issue: SSL certificate errors
// Solution: Ignore HTTPS errors
export default defineConfig({
  use: {
    ignoreHTTPSErrors: true,
  }
});

// Issue: Slow network in CI
// Solution: Add network idle wait
await page.waitForLoadState('networkidle');
```

#### Locator Issues

```typescript
// Issue: Element not found
// Solution: Use more robust locators
// ❌ Bad
await page.locator('.button').click();

// ✅ Good
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByTestId('submit-button').click();

// Issue: Element not visible
// Solution: Wait for visibility
await page.getByTestId('button').waitFor({ state: 'visible' });
await expect(page.getByTestId('button')).toBeVisible();

// Issue: Element not clickable
// Solution: Wait for actionability
await page.getByTestId('button').waitFor({ state: 'attached' });
await page.getByTestId('button').click({ force: true });
```

#### Timing Issues

```typescript
// Issue: Race conditions
// Solution: Use proper waits
// ❌ Bad
await page.click('button');
await page.waitForTimeout(2000);

// ✅ Good
await page.click('button');
await page.waitForURL('**/success');
await expect(page.getByText('Success')).toBeVisible();

// Issue: Flaky tests
// Solution: Add retry logic
test('flaky test', async ({ page }) => {
  await expect(async () => {
    await page.goto('/page');
    await expect(page.getByTestId('element')).toBeVisible();
  }).toPass({ timeout: 10000 });
});
```

#### CI/CD Issues

```yaml
# Issue: Tests failing in CI
# Solution: Add proper setup
# .github/workflows/test.yml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test
      - uses: actions/upload-artifact@v3
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

### B.2 Debugging Techniques

#### Debug Mode

```bash
# Run tests in debug mode
npx playwright test --debug

# Run specific test in debug mode
npx playwright test test.spec.ts --debug

# Run with headed browser
npx playwright test --headed

# Run with slow motion
npx playwright test --headed --project=chromium
```

#### Trace Viewer

```typescript
// Enable trace for debugging
export default defineConfig({
  use: {
    trace: 'on-first-retry', // or 'on' for all tests
  }
});

// View trace
npx playwright show-trace trace.zip
```

#### Screenshot Debugging

```typescript
// Take screenshots on failure
test('debug test', async ({ page }) => {
  await page.goto('/page');

  // Take screenshot for debugging
  await page.screenshot({ path: 'debug-screenshot.png' });

  // Take screenshot of specific element
  await page.locator('.element').screenshot({ path: 'element.png' });
});
```

#### Console Debugging

```typescript
// Add console logging
test('debug with console', async ({ page }) => {
  // Listen to console messages
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));

  // Listen to page errors
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

  // Listen to network requests
  page.on('request', request => console.log('REQUEST:', request.url()));
  page.on('response', response => console.log('RESPONSE:', response.url(), response.status()));
});
```

### B.3 Performance Issues

#### Memory Leaks

```typescript
// Check for memory leaks
test('memory leak test', async ({ page }) => {
  const initialMemory = await page.evaluate(() => {
    return performance.memory?.usedJSHeapSize || 0;
  });

  // Perform actions
  for (let i = 0; i < 10; i++) {
    await page.goto('/page');
    await page.waitForLoadState('networkidle');
  }

  const finalMemory = await page.evaluate(() => {
    return performance.memory?.usedJSHeapSize || 0;
  });

  const memoryIncrease = finalMemory - initialMemory;
  expect(memoryIncrease).toBeLessThan(50 * 1024 * 1024); // 50MB
});
```

#### Slow Tests

```typescript
// Optimize test performance
export default defineConfig({
  use: {
    // Disable unnecessary features
    javaScriptEnabled: true,
    bypassCSP: true,

    // Optimize viewport
    viewport: { width: 1920, height: 1080 },

    // Disable images for faster loading
    extraHTTPHeaders: {
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
    }
  }
});

// Use parallel execution
export default defineConfig({
  fullyParallel: true,
  workers: process.env.CI ? 8 : undefined,
});
```

### B.4 Visual Testing Issues

#### Baseline Management

```bash
# Update baselines
npx playwright test --update-snapshots

# Update specific test baselines
npx playwright test test.spec.ts --update-snapshots

# Clean baselines
rm -rf baselines/
```

#### Visual Regression Debugging

```typescript
// Debug visual differences
test('debug visual test', async ({ page }) => {
  await page.goto('/page');

  // Take screenshots for comparison
  await page.screenshot({ path: 'current.png' });

  // Compare with baseline
  const baseline = readFileSync('baselines/page.png');
  const current = await page.screenshot();

  // Generate diff
  const diff = pixelmatch(current, baseline, null, 1920, 1080, { threshold: 0.1 });
  console.log('Diff pixels:', diff);
});
```

### B.5 API Testing Issues

#### Authentication Issues

```typescript
// Handle authentication in API tests
test('authenticated API test', async ({ request }) => {
  // Get auth token
  const authResponse = await request.post('/api/auth/login', {
    data: {
      username: process.env.API_USER,
      password: process.env.API_PASS
    }
  });

  const token = await authResponse.json().then(data => data.token);

  // Use token in subsequent requests
  const response = await request.get('/api/protected', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  expect(response).toBeOK();
});
```

#### Rate Limiting

```typescript
// Handle rate limiting
test('rate limited API test', async ({ request }) => {
  const responses = [];

  for (let i = 0; i < 10; i++) {
    const response = await request.get('/api/data');
    responses.push(response);

    // Add delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  // Check for rate limit responses
  const rateLimited = responses.filter(r => r.status() === 429);
  expect(rateLimited.length).toBeLessThan(3);
});
```

## Appendix C: Best Practices Checklist

### C.1 Test Design Best Practices

#### ✅ Do's

- [ ] Use descriptive test names
- [ ] Follow AAA pattern (Arrange, Act, Assert)
- [ ] Keep tests independent
- [ ] Use data-driven tests for multiple scenarios
- [ ] Implement proper cleanup in afterEach/afterAll
- [ ] Use meaningful assertions
- [ ] Handle async operations properly
- [ ] Use page objects for maintainability
- [ ] Implement proper error handling
- [ ] Use environment-specific configurations

#### ❌ Don'ts

- [ ] Don't use hardcoded waits
- [ ] Don't rely on brittle selectors
- [ ] Don't test multiple things in one test
- [ ] Don't ignore test failures
- [ ] Don't use production data in tests
- [ ] Don't skip proper setup/teardown
- [ ] Don't use magic numbers
- [ ] Don't test implementation details
- [ ] Don't make tests dependent on each other
- [ ] Don't ignore performance implications

### C.2 Code Quality Checklist

#### TypeScript Best Practices

- [ ] Use strict TypeScript configuration
- [ ] Define proper interfaces and types
- [ ] Use generics for reusable components
- [ ] Implement proper error handling
- [ ] Use async/await consistently
- [ ] Avoid any type usage
- [ ] Use proper module imports/exports
- [ ] Implement proper logging
- [ ] Use constants for magic values
- [ ] Follow naming conventions

#### Playwright Best Practices

- [ ] Use recommended locators (getByRole, getByTestId)
- [ ] Implement proper waiting strategies
- [ ] Use auto-waiting features
- [ ] Handle multiple windows/tabs properly
- [ ] Implement proper network mocking
- [ ] Use storage state for authentication
- [ ] Implement proper screenshot/video capture
- [ ] Use trace viewer for debugging
- [ ] Implement proper retry logic
- [ ] Use proper test isolation

### C.3 CI/CD Best Practices

#### Pipeline Configuration

- [ ] Use declarative pipeline syntax
- [ ] Implement proper error handling
- [ ] Use parallel execution where possible
- [ ] Implement proper artifact management
- [ ] Use environment-specific configurations
- [ ] Implement proper notification systems
- [ ] Use proper security practices
- [ ] Implement proper logging
- [ ] Use proper resource management
- [ ] Implement proper rollback strategies

#### Security Best Practices

- [ ] Use secrets management
- [ ] Implement proper access controls
- [ ] Use secure communication protocols
- [ ] Implement proper audit logging
- [ ] Use least privilege principle
- [ ] Implement proper input validation
- [ ] Use secure coding practices
- [ ] Implement proper error handling
- [ ] Use secure configuration management
- [ ] Implement proper monitoring

### C.4 Performance Best Practices

#### Test Performance

- [ ] Use parallel test execution
- [ ] Implement proper test sharding
- [ ] Use efficient selectors
- [ ] Minimize network requests
- [ ] Use proper caching strategies
- [ ] Implement proper resource cleanup
- [ ] Use efficient data management
- [ ] Implement proper timeout strategies
- [ ] Use proper browser management
- [ ] Implement proper memory management

#### Application Performance

- [ ] Monitor Core Web Vitals
- [ ] Implement proper caching
- [ ] Use efficient data structures
- [ ] Implement proper lazy loading
- [ ] Use efficient algorithms
- [ ] Implement proper resource optimization
- [ ] Use efficient database queries
- [ ] Implement proper CDN usage
- [ ] Use efficient image optimization
- [ ] Implement proper monitoring

## Appendix D: Reference Materials

### D.1 Useful Commands

#### Playwright Commands

```bash
# Install Playwright
npm init playwright@latest

# Install browsers
npx playwright install
npx playwright install --with-deps

# Run tests
npx playwright test
npx playwright test --headed
npx playwright test --debug
npx playwright test --ui

# Generate code
npx playwright codegen
npx playwright codegen --target=typescript

# Show reports
npx playwright show-report
npx playwright show-trace trace.zip

# Update snapshots
npx playwright test --update-snapshots

# Install specific browsers
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

#### Development Commands

```bash
# Type checking
npx tsc --noEmit

# Linting
npm run lint
npm run lint:fix

# Formatting
npm run format
npm run format:check

# Testing
npm run test
npm run test:smoke
npm run test:regression

# Reporting
npm run allure:generate
npm run allure:open
npm run report:coverage
```

### D.2 Environment Variables

#### Required Environment Variables

```bash
# Application URLs
BASE_URL=https://example.com
API_URL=https://api.example.com

# Test credentials
ADMIN_USER=admin@example.com
ADMIN_PASS=admin123
USER_USER=user@example.com
USER_PASS=user123

# CI/CD flags
CI=true
NODE_ENV=test

# Test configuration
TEST_TIMEOUT=30000
RETRY_COUNT=2
WORKERS=8

# Browser configuration
HEADLESS=true
SLOW_MO=0

# Report paths
ALLURE_RESULTS=reports/allure-results
ALLURE_REPORT=reports/allure-report
HTML_REPORT=reports/html
JUNIT_REPORT=reports/junit.xml
```

### D.3 Useful Links

#### Documentation

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Cucumber Documentation](https://cucumber.io/docs/)
- [Allure Documentation](https://docs.qameta.io/allure/)
- [Jenkins Documentation](https://www.jenkins.io/doc/)

#### Tools and Libraries

- [Playwright Test](https://playwright.dev/docs/test)
- [Playwright BDD](https://github.com/cucumber/playwright-bdd)
- [Allure Playwright](https://github.com/allure-framework/allure-js/tree/master/packages/allure-playwright)
- [TypeScript ESLint](https://typescript-eslint.io/)
- [Prettier](https://prettier.io/)

#### Best Practices

- [Testing Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Visual Testing](https://playwright.dev/docs/test-screenshots)
- [API Testing](https://playwright.dev/docs/api-testing)
- [Mobile Testing](https://playwright.dev/docs/mobile)

### D.4 Troubleshooting Quick Reference

#### Common Error Messages

```
Error: browserType.launch: Failed to launch browser
Solution: Install browsers with --with-deps flag

Error: page.goto: net::ERR_CONNECTION_REFUSED
Solution: Check if application is running and BASE_URL is correct

Error: locator.click: Target closed
Solution: Check if page was closed or navigated away

Error: expect.toBeVisible: Timeout 5000ms exceeded
Solution: Increase timeout or check if element is actually visible

Error: page.screenshot: Screenshot timeout
Solution: Wait for page to be stable before taking screenshot
```

#### Debug Commands

```bash
# Debug browser installation
npx playwright install --dry-run

# Debug test execution
npx playwright test --debug

# Debug specific test
npx playwright test test.spec.ts --debug

# Show browser logs
npx playwright test --headed --project=chromium

# Generate trace
npx playwright test --trace on

# Show trace
npx playwright show-trace trace.zip
```

---

**🎉 Congratulations!** You now have a complete, production-ready Playwright + TypeScript automation framework with advanced features including performance testing, visual regression testing, comprehensive configuration files, and detailed troubleshooting guides. This book provides everything needed to build and maintain enterprise-grade test automation solutions.

---

# Part VII — Jenkins CI/CD Pipeline

## 22. Jenkins Pipeline Architecture

### 22.1 Jenkins Pipeline Overview

#### Pipeline Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        Jenkins Pipeline Architecture                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐        │
│  │   Git Trigger   │    │  Webhook Event  │    │  Manual Trigger │        │
│  │                 │    │                 │    │                 │        │
│  └─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘        │
│            │                      │                      │                  │
│            └──────────────────────┼──────────────────────┘                  │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Jenkins Master                                 │    │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │    │
│  │  │ Pipeline Parser │  │  Job Scheduler  │  │  Agent Manager  │  │    │
│  │  │                 │  │                 │  │                 │  │    │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Agent Distribution                              │    │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐            │    │
│  │  │ Linux Agent │    │Windows Agent│    │ macOS Agent │            │    │
│  │  │             │    │             │    │             │            │    │
│  │  │ ┌─────────┐ │    │ ┌─────────┐ │    │ ┌─────────┐ │            │    │
│  │  │ │ Browser │ │    │ │ Browser │ │    │ │ Browser │ │            │    │
│  │  │ │ Tests   │ │    │ │ Tests   │ │    │ │ Tests   │ │            │    │
│  │  │ └─────────┘ │    │ └─────────┘ │    │ └─────────┘ │            │    │
│  │  └─────────────┘    └─────────────┘    └─────────────┘            │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Artifact Collection                              │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Test Results│  │ Screenshots │  │ Video Files │  │ Traces  │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                   │                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Report Generation                               │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐  │    │
│  │  │ Allure      │  │ HTML        │  │ JUnit       │  │ Slack   │  │    │
│  │  │ Reports     │  │ Reports     │  │ Reports     │  │ Notify  │  │    │
│  │  │             │  │             │  │             │  │         │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 22.2 Pipeline Flow Diagram

#### Complete Pipeline Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Pipeline Execution Flow                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. Code Push/Trigger                                                      │
│     ┌─────────────────┐                                                    │
│     │ Git Repository  │                                                    │
│     │ (GitHub/GitLab) │                                                    │
│     └─────────┬───────┘                                                    │
│               │                                                            │
│  2. Jenkins Trigger                                                        │
│     ┌─────────────────┐                                                    │
│     │ Jenkins Master  │                                                    │
│     │ Pipeline Parser │                                                    │
│     └─────────┬───────┘                                                    │
│               │                                                            │
│  3. Environment Setup                                                      │
│     ┌─────────────────┐                                                    │
│     │ Checkout Code   │                                                    │
│     │ Install Dependencies │                                               │
│     │ Setup Browsers  │                                                    │
│     └─────────┬───────┘                                                    │
│               │                                                            │
│  4. Parallel Test Execution                                                │
│     ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐        │
│     │   Linux Agent   │  │ Windows Agent   │  │   macOS Agent   │        │
│     │                 │  │                 │  │                 │        │
│     │ ┌─────────────┐ │  │ ┌─────────────┐ │  │ ┌─────────────┐ │        │
│     │ │ Chromium    │ │  │ │ Chromium    │ │  │ │ Chromium    │ │        │
│     │ │ Firefox     │ │  │ │ Firefox     │ │  │ │ Firefox     │ │        │
│     │ │ WebKit      │ │  │ │ WebKit      │ │  │ │ WebKit      │ │        │
│     │ └─────────────┘ │  │ └─────────────┘ │  │ └─────────────┘ │        │
│     └─────────────────┘  └─────────────────┘  └─────────────────┘        │
│               │                      │                      │              │
│  5. Artifact Collection                                                │
│     ┌─────────────────────────────────────────────────────────────────┐    │
│     │ Collect Test Results, Screenshots, Videos, Traces            │    │
│     └─────────────────┬─────────────────────────────────────────────┘    │
│                       │                                                 │
│  6. Report Generation                                                   │
│     ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐      │
│     │ Allure Report   │  │ HTML Report     │  │ JUnit Report    │      │
│     └─────────────────┘  └─────────────────┘  └─────────────────┘      │
│                       │                                                 │
│  7. Notification                                                       │
│     ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐      │
│     │ Slack Alert     │  │ Email Alert     │  │ Dashboard Update│      │
│     └─────────────────┘  └─────────────────┘  └─────────────────┘      │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 22.3 Jenkins Configuration

#### Jenkinsfile Structure

```groovy
// Jenkinsfile
pipeline {
    agent none
    options {
        timestamps()
        timeout(time: 2, unit: 'HOURS')
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        // Base URLs
        BASE_URL = credentials('app-base-url')
        API_URL = credentials('api-base-url')

        // Test credentials
        ADMIN_USER = credentials('admin-username')
        ADMIN_PASS = credentials('admin-password')
        USER_USER = credentials('user-username')
        USER_PASS = credentials('user-password')

        // CI/CD flags
        CI = 'true'
        NODE_ENV = 'test'

        // Test configuration
        TEST_TIMEOUT = '30000'
        RETRY_COUNT = '2'
        WORKERS = '8'

        // Report paths
        ALLURE_RESULTS = 'reports/allure-results'
        ALLURE_REPORT = 'reports/allure-report'
        HTML_REPORT = 'reports/html'
        JUNIT_REPORT = 'reports/junit.xml'
    }

    triggers {
        // Git webhook trigger
        GenericTrigger(
            genericVariables: [
                [key: 'ref', value: '$.ref'],
                [key: 'repository', value: '$.repository.name'],
                [key: 'commit', value: '$.head_commit.id']
            ],
            causeString: 'Triggered by $ref',
            token: 'your-webhook-token'
        )
    }

    stages {
        stage('Checkout & Setup') {
            agent { label 'linux' }
            steps {
                script {
                    // Checkout code
                    checkout scm

                    // Setup environment
                    sh '''
                        echo "Setting up environment..."
                        node --version
                        npm --version

                        # Install dependencies
                        npm ci

                        # Install Playwright browsers
                        npx playwright install --with-deps

                        # Create necessary directories
                        mkdir -p reports/allure-results
                        mkdir -p reports/html
                        mkdir -p reports/screenshots
                        mkdir -p reports/videos
                        mkdir -p reports/traces
                    '''

                    // Stash artifacts for other agents
                    stash name: 'source-code', includes: '**/*'
                    stash name: 'node-modules', includes: 'node_modules/**'
                }
            }
            post {
                always {
                    script {
                        // Archive setup logs
                        archiveArtifacts artifacts: 'npm-debug.log*,yarn-debug.log*,yarn-error.log*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Lint & Security') {
            agent { label 'linux' }
            steps {
                script {
                    unstash 'source-code'
                    unstash 'node-modules'

                    sh '''
                        echo "Running linting and security checks..."

                        # Run ESLint
                        npm run lint || true

                        # Run security audit
                        npm audit --audit-level=moderate || true

                        # Run TypeScript compilation check
                        npx tsc --noEmit

                        # Run Prettier check
                        npx prettier --check "src/**/*.{ts,js}" "tests/**/*.{ts,js}" || true
                    '''
                }
            }
            post {
                always {
                    script {
                        // Archive linting results
                        archiveArtifacts artifacts: 'eslint-report.xml,security-audit.json', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Unit Tests') {
            agent { label 'linux' }
            steps {
                script {
                    unstash 'source-code'
                    unstash 'node-modules'

                    sh '''
                        echo "Running unit tests..."

                        # Run Jest unit tests
                        npm run test:unit -- --coverage --watchAll=false

                        # Generate coverage report
                        npm run test:coverage
                    '''
                }
            }
            post {
                always {
                    script {
                        // Publish coverage report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'coverage/lcov-report',
                            reportFiles: 'index.html',
                            reportName: 'Unit Test Coverage'
                        ])

                        // Archive coverage artifacts
                        archiveArtifacts artifacts: 'coverage/**/*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('E2E Test Matrix') {
            parallel {
                stage('Linux Tests') {
                    agent { label 'linux' }
                    stages {
                        stage('Linux Chromium') {
                            steps {
                                script {
                                    unstash 'source-code'
                                    unstash 'node-modules'

                                    sh '''
                                        echo "Running Linux Chromium tests..."
                                        npx playwright test --project=chromium --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        // Archive test artifacts
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'linux-allure-results', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Linux Firefox') {
                            steps {
                                script {
                                    sh '''
                                        echo "Running Linux Firefox tests..."
                                        npx playwright test --project=firefox --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'linux-firefox-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Linux WebKit') {
                            steps {
                                script {
                                    sh '''
                                        echo "Running Linux WebKit tests..."
                                        npx playwright test --project=webkit --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'linux-webkit-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }
                    }
                }

                stage('Windows Tests') {
                    agent { label 'windows' }
                    stages {
                        stage('Windows Setup') {
                            steps {
                                script {
                                    unstash 'source-code'

                                    bat '''
                                        echo Setting up Windows environment...
                                        npm ci
                                        npx playwright install
                                    '''

                                    stash name: 'windows-node-modules', includes: 'node_modules/**'
                                }
                            }
                        }

                        stage('Windows Chromium') {
                            steps {
                                script {
                                    unstash 'windows-node-modules'

                                    bat '''
                                        echo Running Windows Chromium tests...
                                        npx playwright test --project=chromium --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'windows-allure-results', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Windows Firefox') {
                            steps {
                                script {
                                    bat '''
                                        echo Running Windows Firefox tests...
                                        npx playwright test --project=firefox --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'windows-firefox-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('Windows WebKit') {
                            steps {
                                script {
                                    bat '''
                                        echo Running Windows WebKit tests...
                                        npx playwright test --project=webkit --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'windows-webkit-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }
                    }
                }

                stage('macOS Tests') {
                    agent { label 'mac' }
                    stages {
                        stage('macOS Setup') {
                            steps {
                                script {
                                    unstash 'source-code'

                                    sh '''
                                        echo Setting up macOS environment...
                                        npm ci
                                        npx playwright install
                                    '''

                                    stash name: 'macos-node-modules', includes: 'node_modules/**'
                                }
                            }
                        }

                        stage('macOS Chromium') {
                            steps {
                                script {
                                    unstash 'macos-node-modules'

                                    sh '''
                                        echo Running macOS Chromium tests...
                                        npx playwright test --project=chromium --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'macos-allure-results', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('macOS Firefox') {
                            steps {
                                script {
                                    sh '''
                                        echo Running macOS Firefox tests...
                                        npx playwright test --project=firefox --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'macos-firefox-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }

                        stage('macOS WebKit') {
                            steps {
                                script {
                                    sh '''
                                        echo Running macOS WebKit tests...
                                        npx playwright test --project=webkit --reporter=list,allure-playwright,junit
                                    '''
                                }
                            }
                            post {
                                always {
                                    script {
                                        archiveArtifacts artifacts: 'reports/**/*,test-results/**/*', allowEmptyArchive: true
                                        stash name: 'macos-webkit-allure', includes: 'reports/allure-results/**'
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        stage('Generate Reports') {
            agent { label 'linux' }
            steps {
                script {
                    // Collect Allure results from all platforms
                    unstash 'linux-allure-results'
                    unstash 'linux-firefox-allure'
                    unstash 'linux-webkit-allure'
                    unstash 'windows-allure-results'
                    unstash 'windows-firefox-allure'
                    unstash 'windows-webkit-allure'
                    unstash 'macos-allure-results'
                    unstash 'macos-firefox-allure'
                    unstash 'macos-webkit-allure'

                    sh '''
                        echo "Generating comprehensive reports..."

                        # Generate Allure report
                        npx allure generate reports/allure-results --clean -o reports/allure-report

                        # Generate HTML report
                        npx playwright show-report reports/html

                        # Generate JUnit report
                        echo "JUnit report generated"
                    '''
                }
            }
            post {
                always {
                    script {
                        // Publish Allure report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'reports/allure-report',
                            reportFiles: 'index.html',
                            reportName: 'Allure Test Report'
                        ])

                        // Publish HTML report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'reports/html',
                            reportFiles: 'index.html',
                            reportName: 'Playwright HTML Report'
                        ])

                        // Archive all reports
                        archiveArtifacts artifacts: 'reports/**/*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Performance Analysis') {
            agent { label 'linux' }
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    sh '''
                        echo "Running performance analysis..."

                        # Analyze test execution times
                        npm run test:performance

                        # Generate performance report
                        npm run report:performance
                    '''
                }
            }
            post {
                always {
                    script {
                        // Publish performance report
                        publishHTML(target: [
                            allowMissing: true,
                            keepAll: true,
                            reportDir: 'reports/performance',
                            reportFiles: 'index.html',
                            reportName: 'Performance Report'
                        ])

                        archiveArtifacts artifacts: 'reports/performance/**/*', allowEmptyArchive: true
                    }
                }
            }
        }

        stage('Security Scan') {
            agent { label 'linux' }
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    sh '''
                        echo "Running security scans..."

                        # Run OWASP ZAP security scan
                        npm run security:scan

                        # Run dependency vulnerability scan
                        npm audit --audit-level=high

                        # Run SAST scan
                        npm run security:sast
                    '''
                }
            }
            post {
                always {
                    script {
                        // Archive security reports
                        archiveArtifacts artifacts: 'reports/security/**/*', allowEmptyArchive: true
                    }
                }
            }
        }
    }

    post {
        always {
            script {
                // Clean up workspace
                cleanWs()
            }
        }

        success {
            script {
                // Send success notification
                emailext (
                    subject: "✅ Pipeline Succeeded: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                    body: """
                        <h2>Pipeline Success</h2>
                        <p><strong>Job:</strong> ${env.JOB_NAME}</p>
                        <p><strong>Build:</strong> #${env.BUILD_NUMBER}</p>
                        <p><strong>Branch:</strong> ${env.GIT
