import { Before, After, BeforeAll, AfterAll, ITestCaseHookParameter } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { chromium } from '@playwright/test';

let browser: Browser;
let context: BrowserContext;
let page: Page;

BeforeAll(async function() {
  console.log('Starting browser...');
  browser = await chromium.launch({
    headless: process.env.CI ? true : false,
    slowMo: process.env.CI ? 0 : 100
  });
});

Before(async function(this: any) {
  console.log('Creating new browser context...');
  const contextOptions: any = {
    viewport: { width: 1280, height: 720 }
  };
  
  if (process.env.CI) {
    contextOptions.recordVideo = { dir: 'videos/' };
    contextOptions.recordHar = { path: 'traces/' };
  }
  
  context = await browser.newContext(contextOptions);
  
  page = await context.newPage();
  
  // Attach page to the world object
  this.page = page;
  this.context = context;
  this.browser = browser;
});

After(async function(this: any, scenario: ITestCaseHookParameter) {
  console.log(`Scenario "${scenario.pickle.name}" completed`);
  
  // Take screenshot on failure
  if (scenario.result?.status === 'FAILED') {
    try {
      const screenshot = await this.page.screenshot({
        path: `screenshots/failed-${scenario.pickle.name.replace(/\s+/g, '-')}.png`,
        fullPage: true
      });
      await this.attach(screenshot, 'image/png');
    } catch (error) {
      console.log('Screenshot failed:', error);
    }
  }
  
  // Close context
  try {
    await this.context.close();
  } catch (error) {
    console.log('Context close failed:', error);
  }
});

AfterAll(async function() {
  console.log('Closing browser...');
  try {
    await browser.close();
  } catch (error) {
    console.log('Browser close failed:', error);
  }
});

// Utility function to get the current page
export function getCurrentPage(): Page {
  return page;
}

// Utility function to get the current context
export function getCurrentContext(): BrowserContext {
  return context;
}

// Utility function to get the browser instance
export function getBrowser(): Browser {
  return browser;
}
