import { Page, expect } from '@playwright/test';

export interface PerformanceMetrics {
  loadTime: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
  firstInputDelay: number;
  timeToInteractive: number;
  domContentLoaded: number;
  windowLoad: number;
}

export interface LighthouseMetrics {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  firstInputDelay: number;
  cumulativeLayoutShift: number;
}

export interface NetworkMetrics {
  totalRequests: number;
  totalSize: number;
  averageResponseTime: number;
  slowestRequest: {
    url: string;
    time: number;
  };
  failedRequests: number;
}

export class PerformanceUtils {
  constructor(private readonly page: Page) {}

  // ==================== Basic Performance Measurement ====================

  async measurePageLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.page.waitForLoadState('networkidle');
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureElementLoadTime(selector: string): Promise<number> {
    const startTime = Date.now();
    await this.page.waitForSelector(selector, { state: 'visible' });
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureActionTime(action: () => Promise<void>): Promise<number> {
    const startTime = Date.now();
    await action();
    const endTime = Date.now();
    return endTime - startTime;
  }

  // ==================== Core Web Vitals Measurement ====================

  async getCoreWebVitals(): Promise<{
    LCP: number;
    FID: number;
    CLS: number;
    FCP: number;
    TTFB: number;
  }> {
    const metrics = await this.page.evaluate(() => {
      return new Promise<{
        LCP: number;
        FID: number;
        CLS: number;
        FCP: number;
        TTFB: number;
      }>((resolve) => {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const metrics: any = {};

          entries.forEach((entry) => {
            if (entry.entryType === 'largest-contentful-paint') {
              metrics.LCP = entry.startTime;
            } else if (entry.entryType === 'first-input') {
              metrics.FID = (entry as any).processingStart - entry.startTime;
            } else if (entry.entryType === 'layout-shift') {
              metrics.CLS = (metrics.CLS || 0) + (entry as any).value;
            } else if (entry.entryType === 'paint') {
              if (entry.name === 'first-contentful-paint') {
                metrics.FCP = entry.startTime;
              }
            }
          });

          // Get TTFB from navigation timing
          const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
          if (navigationEntry) {
            metrics.TTFB = navigationEntry.responseStart - navigationEntry.requestStart;
          }

          resolve(metrics);
        });

        observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift', 'paint'] });
      });
    });

    return metrics;
  }

  async waitForCoreWebVitals(): Promise<void> {
    await this.page.evaluate(() => {
      return new Promise<void>((resolve) => {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          let hasLCP = false;
          let hasFID = false;

          entries.forEach((entry) => {
            if (entry.entryType === 'largest-contentful-paint') {
              hasLCP = true;
            } else if (entry.entryType === 'first-input') {
              hasFID = true;
            }
          });

          if (hasLCP && hasFID) {
            observer.disconnect();
            resolve();
          }
        });

        observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input'] });
      });
    });
  }

  // ==================== Network Performance Monitoring ====================

  async monitorNetworkPerformance(): Promise<NetworkMetrics> {
    const networkData = await this.page.evaluate(() => {
      return new Promise<NetworkMetrics>((resolve) => {
        const requests: Array<{ url: string; time: number; size: number; failed: boolean }> = [];
        let totalSize = 0;
        let failedCount = 0;

        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            if (entry.entryType === 'resource') {
              const resourceEntry = entry as PerformanceResourceTiming;
              const size = resourceEntry.transferSize || 0;
              const time = resourceEntry.responseEnd - resourceEntry.requestStart;
              const failed = resourceEntry.responseEnd === 0;

              requests.push({
                url: resourceEntry.name,
                time,
                size,
                failed
              });

              totalSize += size;
              if (failed) failedCount++;
            }
          });
        });

        observer.observe({ entryTypes: ['resource'] });

        // Wait for network idle
        setTimeout(() => {
          observer.disconnect();
          
          const averageTime = requests.length > 0 
            ? requests.reduce((sum, req) => sum + req.time, 0) / requests.length 
            : 0;
          
          const slowestRequest = requests.reduce((slowest, current) => 
            current.time > slowest.time ? current : slowest, 
            { url: '', time: 0 }
          );

          resolve({
            totalRequests: requests.length,
            totalSize,
            averageResponseTime: averageTime,
            slowestRequest,
            failedRequests: failedCount
          });
        }, 5000);
      });
    });

    return networkData;
  }

  // ==================== Memory Usage Monitoring ====================

  async getMemoryUsage(): Promise<{
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
  }> {
    return await this.page.evaluate(() => {
      const memory = (performance as any).memory;
      return {
        usedJSHeapSize: memory?.usedJSHeapSize || 0,
        totalJSHeapSize: memory?.totalJSHeapSize || 0,
        jsHeapSizeLimit: memory?.jsHeapSizeLimit || 0
      };
    });
  }

  async monitorMemoryLeaks(): Promise<{
    initialMemory: number;
    finalMemory: number;
    memoryIncrease: number;
  }> {
    const initialMemory = await this.getMemoryUsage();
    
    // Perform some actions that might cause memory leaks
    await this.page.evaluate(() => {
      // Simulate user interactions
      for (let i = 0; i < 10; i++) {
        const element = document.createElement('div');
        document.body.appendChild(element);
        setTimeout(() => element.remove(), 100);
      }
    });

    await this.page.waitForTimeout(2000);
    
    const finalMemory = await this.getMemoryUsage();
    
    return {
      initialMemory: initialMemory.usedJSHeapSize,
      finalMemory: finalMemory.usedJSHeapSize,
      memoryIncrease: finalMemory.usedJSHeapSize - initialMemory.usedJSHeapSize
    };
  }

  // ==================== Lighthouse Integration ====================

  async runLighthouseAudit(): Promise<LighthouseMetrics> {
    // This would typically integrate with Lighthouse CLI
    // For now, we'll simulate the metrics
    const metrics = await this.page.evaluate(() => {
      return new Promise<LighthouseMetrics>((resolve) => {
        // Simulate Lighthouse metrics
        setTimeout(() => {
          resolve({
            performance: Math.random() * 100,
            accessibility: Math.random() * 100,
            bestPractices: Math.random() * 100,
            seo: Math.random() * 100,
            firstContentfulPaint: Math.random() * 3000,
            largestContentfulPaint: Math.random() * 5000,
            firstInputDelay: Math.random() * 100,
            cumulativeLayoutShift: Math.random() * 0.1
          });
        }, 1000);
      });
    });

    return metrics;
  }

  // ==================== Performance Assertions ====================

  async assertPageLoadTimeUnder(threshold: number): Promise<void> {
    const loadTime = await this.measurePageLoadTime();
    expect(loadTime).toBeLessThan(threshold);
  }

  async assertCoreWebVitalsMeetStandards(): Promise<void> {
    const metrics = await this.getCoreWebVitals();
    
    // Google's recommended thresholds
    expect(metrics.LCP).toBeLessThan(2500); // Largest Contentful Paint < 2.5s
    expect(metrics.FID).toBeLessThan(100); // First Input Delay < 100ms
    expect(metrics.CLS).toBeLessThan(0.1); // Cumulative Layout Shift < 0.1
    expect(metrics.FCP).toBeLessThan(1800); // First Contentful Paint < 1.8s
    expect(metrics.TTFB).toBeLessThan(800); // Time to First Byte < 800ms
  }

  async assertNetworkPerformance(thresholds: {
    maxRequests?: number;
    maxTotalSize?: number;
    maxAverageResponseTime?: number;
    maxFailedRequests?: number;
  }): Promise<void> {
    const networkMetrics = await this.monitorNetworkPerformance();
    
    if (thresholds.maxRequests) {
      expect(networkMetrics.totalRequests).toBeLessThan(thresholds.maxRequests);
    }
    if (thresholds.maxTotalSize) {
      expect(networkMetrics.totalSize).toBeLessThan(thresholds.maxTotalSize);
    }
    if (thresholds.maxAverageResponseTime) {
      expect(networkMetrics.averageResponseTime).toBeLessThan(thresholds.maxAverageResponseTime);
    }
    if (thresholds.maxFailedRequests) {
      expect(networkMetrics.failedRequests).toBeLessThan(thresholds.maxFailedRequests);
    }
  }

  async assertMemoryUsageUnder(threshold: number): Promise<void> {
    const memoryUsage = await this.getMemoryUsage();
    expect(memoryUsage.usedJSHeapSize).toBeLessThan(threshold);
  }

  // ==================== Performance Testing Scenarios ====================

  async simulateHighLoad(actions: Array<() => Promise<void>>, iterations: number = 10): Promise<{
    averageTime: number;
    minTime: number;
    maxTime: number;
    totalTime: number;
  }> {
    const times: number[] = [];

    for (let i = 0; i < iterations; i++) {
      const startTime = Date.now();
      
      for (const action of actions) {
        await action();
      }
      
      const endTime = Date.now();
      times.push(endTime - startTime);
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

  async simulateConcurrentUsers(userCount: number, action: () => Promise<void>): Promise<{
    successfulExecutions: number;
    failedExecutions: number;
    averageTime: number;
    totalTime: number;
  }> {
    const startTime = Date.now();
    const promises = Array(userCount).fill(null).map(() => action());
    
    const results = await Promise.allSettled(promises);
    const endTime = Date.now();
    
    const successfulExecutions = results.filter(result => result.status === 'fulfilled').length;
    const failedExecutions = results.filter(result => result.status === 'rejected').length;
    const totalTime = endTime - startTime;
    const averageTime = totalTime / userCount;

    return {
      successfulExecutions,
      failedExecutions,
      averageTime,
      totalTime
    };
  }

  // ==================== Performance Monitoring ====================

  async startPerformanceMonitoring(): Promise<void> {
    await this.page.evaluate(() => {
      // Set up performance monitoring
      window.performance.mark('test-start');
    });
  }

  async endPerformanceMonitoring(): Promise<PerformanceMetrics> {
    return await this.page.evaluate(() => {
      return new Promise<PerformanceMetrics>((resolve) => {
        window.performance.mark('test-end');
        window.performance.measure('test-duration', 'test-start', 'test-end');
        
        const measure = window.performance.getEntriesByName('test-duration')[0];
        
        // Get navigation timing
        const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        
        resolve({
          loadTime: measure.duration,
          firstContentfulPaint: 0, // Would need to be calculated
          largestContentfulPaint: 0, // Would need to be calculated
          cumulativeLayoutShift: 0, // Would need to be calculated
          firstInputDelay: 0, // Would need to be calculated
          timeToInteractive: navigationEntry?.domInteractive || 0,
          domContentLoaded: navigationEntry?.domContentLoadedEventEnd || 0,
          windowLoad: navigationEntry?.loadEventEnd || 0
        });
      });
    });
  }

  // ==================== Performance Reporting ====================

  async generatePerformanceReport(): Promise<{
    timestamp: string;
    url: string;
    coreWebVitals: any;
    networkMetrics: NetworkMetrics;
    memoryUsage: any;
    lighthouseMetrics: LighthouseMetrics;
  }> {
    const coreWebVitals = await this.getCoreWebVitals();
    const networkMetrics = await this.monitorNetworkPerformance();
    const memoryUsage = await this.getMemoryUsage();
    const lighthouseMetrics = await this.runLighthouseAudit();
    const url = this.page.url();

    return {
      timestamp: new Date().toISOString(),
      url,
      coreWebVitals,
      networkMetrics,
      memoryUsage,
      lighthouseMetrics
    };
  }

  // ==================== Utility Methods ====================

  async waitForPerformanceIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1000); // Additional wait for any pending operations
  }

  async clearPerformanceCache(): Promise<void> {
    await this.page.evaluate(() => {
      if ('caches' in window) {
        caches.keys().then(names => {
          names.forEach(name => caches.delete(name));
        });
      }
    });
  }

  async setSlowNetwork(): Promise<void> {
    await this.page.route('**/*', route => {
      route.continue();
    });
    
    // Simulate slow network
    await this.page.addInitScript(() => {
      // Override fetch to add delay
      const originalFetch = window.fetch;
      window.fetch = async (...args) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return originalFetch(...args);
      };
    });
  }
}

