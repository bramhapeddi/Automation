import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected page: Page) {}

  // ==================== Common Locator Methods ====================

  protected byTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  protected byRole(role: string, options?: { name?: string }): Locator {
    return this.page.getByRole(role as any, options);
  }

  protected byLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  protected byText(text: string, options?: { exact?: boolean }): Locator {
    return this.page.getByText(text, options);
  }

  protected byPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder);
  }

  protected byTitle(title: string): Locator {
    return this.page.getByTitle(title);
  }

  protected byAltText(altText: string): Locator {
    return this.page.getByAltText(altText);
  }

  // ==================== Common Action Methods ====================

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  async waitForElement(selector: string, timeout = 5000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }

  async waitForElementToBeVisible(selector: string, timeout = 5000): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  async waitForElementToBeHidden(selector: string, timeout = 5000): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async type(locator: Locator, value: string): Promise<void> {
    await locator.type(value);
  }

  async selectOption(locator: Locator, value: string): Promise<void> {
    await locator.selectOption(value);
  }

  async check(locator: Locator): Promise<void> {
    await locator.check();
  }

  async uncheck(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  async doubleClick(locator: Locator): Promise<void> {
    await locator.dblclick();
  }

  async rightClick(locator: Locator): Promise<void> {
    await locator.click({ button: 'right' });
  }

  // ==================== Common Assertion Methods ====================

  async assertElementVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async assertElementHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden();
  }

  async assertElementEnabled(locator: Locator): Promise<void> {
    await expect(locator).toBeEnabled();
  }

  async assertElementDisabled(locator: Locator): Promise<void> {
    await expect(locator).toBeDisabled();
  }

  async assertElementChecked(locator: Locator): Promise<void> {
    await expect(locator).toBeChecked();
  }

  async assertElementNotChecked(locator: Locator): Promise<void> {
    await expect(locator).not.toBeChecked();
  }

  async assertTextContent(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toHaveText(expectedText);
  }

  async assertTextContains(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toContainText(expectedText);
  }

  async getElementText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  async getElementValue(locator: Locator): Promise<string> {
    return await locator.inputValue() || '';
  }

  async assertValue(locator: Locator, expectedValue: string): Promise<void> {
    await expect(locator).toHaveValue(expectedValue);
  }

  async assertUrlContains(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  async assertUrlEquals(url: string): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  async assertTitleContains(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(title));
  }

  async assertTitleEquals(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  async assertToast(message: string): Promise<void> {
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async assertAlert(message: string): Promise<void> {
    this.page.on('dialog', dialog => {
      expect(dialog.message()).toBe(message);
      dialog.accept();
    });
  }

  // ==================== Common Utility Methods ====================

  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ 
      path: `screenshots/${name}.png`,
      fullPage: true 
    });
  }

  async takeElementScreenshot(locator: Locator, name: string): Promise<Buffer> {
    return await locator.screenshot({ 
      path: `screenshots/${name}.png`
    });
  }

  async waitForTimeout(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
  }

  async waitForResponse(url: string): Promise<void> {
    await this.page.waitForResponse(response => response.url().includes(url));
  }

  async waitForRequest(url: string): Promise<void> {
    await this.page.waitForRequest(request => request.url().includes(url));
  }

  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  async waitForDomContentLoaded(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ==================== Keyboard and Mouse Methods ====================

  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  async typeText(text: string): Promise<void> {
    await this.page.keyboard.type(text);
  }

  async pressKeyOnElement(locator: Locator, key: string): Promise<void> {
    await locator.press(key);
  }

  async dragAndDrop(source: Locator, target: Locator): Promise<void> {
    await source.dragTo(target);
  }

  // ==================== Frame and Popup Methods ====================

  async switchToFrame(_frameLocator: Locator): Promise<void> {
    // const frame = frameLocator.frameLocator('iframe');
    // Frame is used for future implementation
    // Note: This is a simplified version. In practice, you'd need to handle frame switching differently
  }

  async switchToPopup(): Promise<Page> {
    const popup = this.page.context().waitForEvent('page');
    return await popup;
  }

  // ==================== Cookie and Storage Methods ====================

  async setCookie(name: string, value: string): Promise<void> {
    await this.page.context().addCookies([{
      name,
      value,
      domain: new URL(this.page.url()).hostname,
      path: '/'
    }]);
  }

  async getCookie(name: string): Promise<string | undefined> {
    const cookies = await this.page.context().cookies();
    const cookie = cookies.find(c => c.name === name);
    return cookie?.value;
  }

  async clearCookies(): Promise<void> {
    await this.page.context().clearCookies();
  }

  async setLocalStorage(key: string, value: string): Promise<void> {
    await this.page.evaluate(({ key, value }) => {
      localStorage.setItem(key, value);
    }, { key, value });
  }

  async getLocalStorage(key: string): Promise<string | null> {
    return await this.page.evaluate((key) => {
      return localStorage.getItem(key);
    }, key);
  }

  async clearLocalStorage(): Promise<void> {
    await this.page.evaluate(() => {
      localStorage.clear();
    });
  }

  // ==================== Network Interception Methods ====================

  async interceptRequest(url: string, response: any): Promise<void> {
    await this.page.route(url, route => {
      route.fulfill({ 
        status: 200, 
        contentType: 'application/json',
        body: JSON.stringify(response)
      });
    });
  }

  async interceptResponse(url: string, handler: (response: any) => void): Promise<void> {
    this.page.on('response', response => {
      if (response.url().includes(url)) {
        handler(response);
      }
    });
  }

  // ==================== Performance Monitoring Methods ====================

  async measurePageLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.page.waitForLoadState('networkidle');
    return Date.now() - startTime;
  }

  async getPageMetrics(): Promise<any> {
    return await this.page.evaluate(() => {
      return {
        loadTime: performance.timing.loadEventEnd - performance.timing.navigationStart,
        domContentLoaded: performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart,
        firstPaint: performance.getEntriesByType('paint')[0]?.startTime || 0,
        firstContentfulPaint: performance.getEntriesByType('paint')[1]?.startTime || 0
      };
    });
  }

  // ==================== Error Handling Methods ====================

  async handleUnexpectedAlert(action: 'accept' | 'dismiss' = 'accept'): Promise<void> {
    this.page.on('dialog', dialog => {
      if (action === 'accept') {
        dialog.accept();
      } else {
        dialog.dismiss();
      }
    });
  }

  async retryAction<T>(
    action: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    let lastError: Error;

    for (let i = 0; i < maxRetries; i++) {
      try {
        return await action();
      } catch (error) {
        lastError = error as Error;
        if (i < maxRetries - 1) {
          await this.waitForTimeout(delay * Math.pow(2, i)); // Exponential backoff
        }
      }
    }

    throw lastError!;
  }

  // ==================== Accessibility Methods ====================

  async checkAccessibility(): Promise<void> {
    // This would integrate with axe-core or similar accessibility testing library
    // For now, we'll provide a placeholder
    console.log('Accessibility check would be performed here');
  }

  async assertAriaLabel(locator: Locator, expectedLabel: string): Promise<void> {
    await expect(locator).toHaveAttribute('aria-label', expectedLabel);
  }

  async assertAriaDescribedBy(locator: Locator, expectedId: string): Promise<void> {
    await expect(locator).toHaveAttribute('aria-describedby', expectedId);
  }

  // ==================== Mobile-Specific Methods ====================

  async swipeLeft(locator: Locator): Promise<void> {
    const box = await locator.boundingBox();
    if (box) {
      await this.page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
      await this.page.mouse.down();
      await this.page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2);
      await this.page.mouse.up();
    }
  }

  async swipeRight(locator: Locator): Promise<void> {
    const box = await locator.boundingBox();
    if (box) {
      await this.page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2);
      await this.page.mouse.down();
      await this.page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
      await this.page.mouse.up();
    }
  }

  async pinchZoom(_locator: Locator, scale: number): Promise<void> {
    // Implementation for pinch zoom gesture
    console.log(`Pinch zoom with scale ${scale} would be performed here`);
    // Locator parameter is used for future implementation
  }

  // ==================== Debug Methods ====================

  async pause(): Promise<void> {
    await this.page.pause();
  }

  async debug(): Promise<void> {
    await this.page.pause();
  }

  async logPageState(): Promise<void> {
    console.log('Current URL:', this.page.url());
    console.log('Page Title:', await this.page.title());
    console.log('Viewport Size:', this.page.viewportSize());
  }
}
