import { test, expect } from '@playwright/test';
import { PerformanceUtils } from '../../src/utils/performance/PerformanceUtils';
import { getBaseUrl } from '../../src/config/environments';

test.describe('Performance Tests', () => {
  let performanceUtils: PerformanceUtils;

  test.beforeAll(async ({ page }) => {
    performanceUtils = new PerformanceUtils(page);
  });

  test.describe('Page Load Performance', () => {
    test('should load homepage within performance budget', async ({ page }) => {
      const startTime = Date.now();
      await page.goto(getBaseUrl());
      await page.waitForLoadState('networkidle');
      const loadTime = Date.now() - startTime;

      expect(loadTime).toBeLessThan(3000); // 3 seconds budget
    });

    test('should load dashboard within performance budget', async ({ page }) => {
      const startTime = Date.now();
      await page.goto(`${getBaseUrl()}/dashboard`);
      await page.waitForLoadState('networkidle');
      const loadTime = Date.now() - startTime;

      expect(loadTime).toBeLessThan(5000); // 5 seconds budget
    });

    test('should load admin panel within performance budget', async ({ page }) => {
      const startTime = Date.now();
      await page.goto(`${getBaseUrl()}/admin`);
      await page.waitForLoadState('networkidle');
      const loadTime = Date.now() - startTime;

      expect(loadTime).toBeLessThan(4000); // 4 seconds budget
    });
  });

  test.describe('Core Web Vitals', () => {
    test('should meet Core Web Vitals standards', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      const metrics = await performanceUtils.getCoreWebVitals();
      
      // Google's recommended thresholds
      expect(metrics.LCP).toBeLessThan(2500); // Largest Contentful Paint < 2.5s
      expect(metrics.FID).toBeLessThan(100); // First Input Delay < 100ms
      expect(metrics.CLS).toBeLessThan(0.1); // Cumulative Layout Shift < 0.1
      expect(metrics.FCP).toBeLessThan(1800); // First Contentful Paint < 1.8s
      expect(metrics.TTFB).toBeLessThan(800); // Time to First Byte < 800ms
    });

    test('should have good performance on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(getBaseUrl());
      
      const metrics = await performanceUtils.getCoreWebVitals();
      
      expect(metrics.LCP).toBeLessThan(2500);
      expect(metrics.FID).toBeLessThan(100);
      expect(metrics.CLS).toBeLessThan(0.1);
    });
  });

  test.describe('Network Performance', () => {
    test('should have efficient network requests', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      const networkMetrics = await performanceUtils.monitorNetworkPerformance();
      
      expect(networkMetrics.totalRequests).toBeLessThan(50);
      expect(networkMetrics.totalSize).toBeLessThan(5 * 1024 * 1024); // 5MB
      expect(networkMetrics.averageResponseTime).toBeLessThan(1000);
      expect(networkMetrics.failedRequests).toBe(0);
    });

    test('should handle concurrent requests efficiently', async ({ page }) => {
      const concurrentTest = await performanceUtils.simulateConcurrentUsers(10, async () => {
        await page.goto(getBaseUrl());
        await page.waitForLoadState('networkidle');
      });

      expect(concurrentTest.successfulExecutions).toBeGreaterThan(8);
      expect(concurrentTest.averageTime).toBeLessThan(10000);
    });
  });

  test.describe('Memory Usage', () => {
    test('should not have memory leaks', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      const initialMemory = await performanceUtils.getMemoryUsage();
      
      // Perform some actions that might cause memory leaks
      for (let i = 0; i < 10; i++) {
        await page.reload();
        await page.waitForLoadState('networkidle');
      }
      
      const finalMemory = await performanceUtils.getMemoryUsage();
      const memoryIncrease = finalMemory.usedJSHeapSize - initialMemory.usedJSHeapSize;
      
      expect(memoryIncrease).toBeLessThan(10 * 1024 * 1024); // 10MB increase max
    });

    test('should stay within memory limits', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      const memoryUsage = await performanceUtils.getMemoryUsage();
      
      expect(memoryUsage.usedJSHeapSize).toBeLessThan(100 * 1024 * 1024); // 100MB limit
    });
  });

  test.describe('Lighthouse Performance', () => {
    test('should meet Lighthouse performance standards', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      const lighthouseMetrics = await performanceUtils.runLighthouseAudit();
      
      expect(lighthouseMetrics.performance).toBeGreaterThan(90);
      expect(lighthouseMetrics.accessibility).toBeGreaterThan(90);
      expect(lighthouseMetrics.bestPractices).toBeGreaterThan(90);
      expect(lighthouseMetrics.seo).toBeGreaterThan(90);
    });
  });

  test.describe('User Interaction Performance', () => {
    test('should respond quickly to user interactions', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      // Test button click performance
      const clickTime = await performanceUtils.measureActionTime(async () => {
        const button = page.getByRole('button', { name: /login/i });
        await button.click();
      });
      
      expect(clickTime).toBeLessThan(1000);
    });

    test('should handle form submissions efficiently', async ({ page }) => {
      await page.goto(`${getBaseUrl()}/login`);
      
      const formSubmitTime = await performanceUtils.measureActionTime(async () => {
        await page.fill('[data-testid="username"]', 'testuser');
        await page.fill('[data-testid="password"]', 'password123');
        await page.click('[data-testid="login-button"]');
        await page.waitForURL(/.*dashboard.*/);
      });
      
      expect(formSubmitTime).toBeLessThan(3000);
    });
  });

  test.describe('Database Performance', () => {
    test('should execute database queries efficiently', async ({ page }) => {
      await page.goto(`${getBaseUrl()}/admin/users`);
      
      const tableLoadTime = await performanceUtils.measureElementLoadTime('[data-testid="users-table"]');
      
      expect(tableLoadTime).toBeLessThan(2000);
    });
  });

  test.describe('API Performance', () => {
    test('should handle API requests efficiently', async ({ page }) => {
      // Intercept API calls to measure performance
      const apiCalls: number[] = [];
      
      page.on('response', response => {
        if (response.url().includes('/api/')) {
          apiCalls.push(response.status());
        }
      });
      
      await page.goto(`${getBaseUrl()}/dashboard`);
      await page.waitForLoadState('networkidle');
      
      // All API calls should be successful
      expect(apiCalls.every(status => status >= 200 && status < 300)).toBeTruthy();
    });
  });

  test.describe('Resource Loading Performance', () => {
    test('should load images efficiently', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      const imageLoadTime = await performanceUtils.measureElementLoadTime('img');
      
      expect(imageLoadTime).toBeLessThan(3000);
    });

    test('should load CSS efficiently', async ({ page }) => {
      const startTime = Date.now();
      await page.goto(getBaseUrl());
      await page.waitForLoadState('domcontentloaded');
      const cssLoadTime = Date.now() - startTime;
      
      expect(cssLoadTime).toBeLessThan(2000);
    });

    test('should load JavaScript efficiently', async ({ page }) => {
      const startTime = Date.now();
      await page.goto(getBaseUrl());
      await page.waitForLoadState('networkidle');
      const jsLoadTime = Date.now() - startTime;
      
      expect(jsLoadTime).toBeLessThan(3000);
    });
  });

  test.describe('Performance Under Load', () => {
    test('should handle high load scenarios', async ({ page }) => {
      const actions = [
        async () => { await page.goto(getBaseUrl()); },
        async () => { await page.click('text=Login'); },
        async () => { await page.fill('[data-testid="username"]', 'testuser'); },
        async () => { await page.fill('[data-testid="password"]', 'password123'); },
        async () => { await page.click('[data-testid="login-button"]'); }
      ];
      
      const loadTest = await performanceUtils.simulateHighLoad(actions, 5);
      
      expect(loadTest.averageTime).toBeLessThan(10000);
      expect(loadTest.maxTime).toBeLessThan(15000);
    });
  });

  test.describe('Performance Monitoring', () => {
    test('should track performance metrics', async ({ page }) => {
      await performanceUtils.startPerformanceMonitoring();
      
      await page.goto(getBaseUrl());
      await page.waitForLoadState('networkidle');
      
      const metrics = await performanceUtils.endPerformanceMonitoring();
      
      expect(metrics.loadTime).toBeGreaterThan(0);
      expect(metrics.timeToInteractive).toBeGreaterThan(0);
    });

    test('should generate performance report', async ({ page }) => {
      await page.goto(getBaseUrl());
      
      const report = await performanceUtils.generatePerformanceReport();
      
      expect(report.timestamp).toBeDefined();
      expect(report.url).toBe(getBaseUrl());
      expect(report.coreWebVitals).toBeDefined();
      expect(report.networkMetrics).toBeDefined();
      expect(report.memoryUsage).toBeDefined();
      expect(report.lighthouseMetrics).toBeDefined();
    });
  });
});

