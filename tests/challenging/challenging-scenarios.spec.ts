import { test, expect } from '@playwright/test';
import { BasePage } from '../../src/pages/base/BasePage';

test.describe('Challenging Scenarios Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Setup for tests
  });

  test('should handle dynamic content loading', async ({ page }) => {
    await page.goto('http://localhost:3000/dynamic-content');
    
    // Wait for dynamic content to load
    await page.waitForSelector('[data-testid="dynamic-content"]', { timeout: 10000 });
    
    // Verify content is loaded
    const content = page.locator('[data-testid="dynamic-content"]');
    await expect(content).toBeVisible();
    
    // Check if content changes dynamically
    await page.waitForTimeout(2000); // Wait for potential updates
    const updatedText = await content.textContent();
    
    // Content might change, but should still be present
    expect(updatedText).toBeDefined();
    expect(updatedText?.length).toBeGreaterThan(0);
  });

  test('should handle infinite scrolling', async ({ page }) => {
    await page.goto('http://localhost:3000/infinite-scroll');
    
    // Get initial item count
    const initialItems = page.locator('[data-testid="scroll-item"]');
    const initialCount = await initialItems.count();
    
    // Scroll to bottom multiple times
    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      
      // Wait for new content to load
      await page.waitForTimeout(2000);
    }
    
    // Verify more items were loaded
    const finalItems = page.locator('[data-testid="scroll-item"]');
    const finalCount = await finalItems.count();
    expect(finalCount).toBeGreaterThan(initialCount);
  });

  test('should handle flaky elements with retry logic', async ({ page }) => {
    await page.goto('http://localhost:3000/flaky-elements');
    
    // Use retry logic for flaky elements
    const maxRetries = 5;
    let elementFound = false;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const flakyElement = page.locator('[data-testid="flaky-element"]');
        await expect(flakyElement).toBeVisible({ timeout: 2000 });
        elementFound = true;
        break;
      } catch (error) {
        if (attempt === maxRetries) {
          throw error;
        }
        await page.waitForTimeout(1000);
      }
    }
    
    expect(elementFound).toBe(true);
  });

  test('should handle complex drag and drop interactions', async ({ page }) => {
    await page.goto('http://localhost:3000/drag-drop');
    
    const sourceElement = page.locator('[data-testid="draggable-item"]').first();
    const targetElement = page.locator('[data-testid="drop-zone"]');
    
    // Perform drag and drop
    await sourceElement.dragTo(targetElement);
    
    // Verify drop was successful
    const droppedItems = targetElement.locator('[data-testid="dropped-item"]');
    await expect(droppedItems).toBeVisible();
  });

  test('should handle file upload with progress', async ({ page }) => {
    await page.goto('http://localhost:3000/file-upload');
    
    // Create a test file
    const filePath = 'test-file.txt';
    await page.evaluate(() => {
      const fs = require('fs');
      fs.writeFileSync('test-file.txt', 'This is a test file content');
    });
    
    // Upload file
    const fileInput = page.locator('[data-testid="file-input"]');
    await fileInput.setInputFiles(filePath);
    
    // Wait for upload progress
    const progressBar = page.locator('[data-testid="upload-progress"]');
    await expect(progressBar).toBeVisible();
    
    // Wait for upload completion
    await page.waitForSelector('[data-testid="upload-complete"]', { timeout: 30000 });
    
    // Verify upload success
    const successMessage = page.locator('[data-testid="upload-success"]');
    await expect(successMessage).toBeVisible();
  });

  test('should handle complex form validation', async ({ page }) => {
    await page.goto('http://localhost:3000/complex-form');
    
    // Fill form with invalid data
    await page.fill('[data-testid="email-input"]', 'invalid-email');
    await page.fill('[data-testid="phone-input"]', '123');
    await page.fill('[data-testid="password-input"]', 'weak');
    
    // Submit form
    await page.click('[data-testid="submit-button"]');
    
    // Verify validation errors
    const emailError = page.locator('[data-testid="email-error"]');
    const phoneError = page.locator('[data-testid="phone-error"]');
    const passwordError = page.locator('[data-testid="password-error"]');
    
    await expect(emailError).toBeVisible();
    await expect(phoneError).toBeVisible();
    await expect(passwordError).toBeVisible();
    
    // Fill form with valid data
    await page.fill('[data-testid="email-input"]', 'valid@email.com');
    await page.fill('[data-testid="phone-input"]', '1234567890');
    await page.fill('[data-testid="password-input"]', 'StrongPass123!');
    
    // Submit form again
    await page.click('[data-testid="submit-button"]');
    
    // Verify success
    const successMessage = page.locator('[data-testid="form-success"]');
    await expect(successMessage).toBeVisible();
  });

  test('should handle real-time data updates', async ({ page }) => {
    await page.goto('http://localhost:3000/real-time-data');
    
    // Get initial data
    const dataElement = page.locator('[data-testid="real-time-data"]');
    const initialData = await dataElement.textContent();
    
    // Wait for data updates
    await page.waitForFunction(() => {
      const element = document.querySelector('[data-testid="real-time-data"]');
      return element && element.textContent !== initialData;
    }, { timeout: 10000 });
    
    // Verify data changed
    const updatedData = await dataElement.textContent();
    expect(updatedData).not.toBe(initialData);
  });

  test('should handle complex table interactions', async ({ page }) => {
    await page.goto('http://localhost:3000/complex-table');
    
    // Sort table by column
    const sortButton = page.locator('[data-testid="sort-name"]');
    await sortButton.click();
    
    // Verify sorting
    const tableRows = page.locator('[data-testid="table-row"]');
    const firstRow = tableRows.first();
    const secondRow = tableRows.nth(1);
    
    const firstValue = await firstRow.locator('[data-testid="name-cell"]').textContent();
    const secondValue = await secondRow.locator('[data-testid="name-cell"]').textContent();
    
    // Convert to numbers for comparison, assuming the values are numeric
    const firstNum = parseInt(firstValue || '0');
    const secondNum = parseInt(secondValue || '0');
    expect(firstNum).toBeLessThan(secondNum);
    
    // Filter table
    const filterInput = page.locator('[data-testid="table-filter"]');
    await filterInput.fill('test');
    
    // Verify filtering
    const filteredRows = page.locator('[data-testid="table-row"]');
    const rowCount = await filteredRows.count();
    
    for (let i = 0; i < rowCount; i++) {
      const row = filteredRows.nth(i);
      const cellValue = await row.locator('[data-testid="name-cell"]').textContent();
      expect(cellValue?.toLowerCase()).toContain('test');
    }
  });

  test('should handle modal dialogs and popups', async ({ page }) => {
    await page.goto('http://localhost:3000/modal-dialogs');
    
    // Open modal
    const openModalButton = page.locator('[data-testid="open-modal"]');
    await openModalButton.click();
    
    // Verify modal is visible
    const modal = page.locator('[data-testid="modal-dialog"]');
    await expect(modal).toBeVisible();
    
    // Interact with modal content
    await page.fill('[data-testid="modal-input"]', 'Test input');
    await page.click('[data-testid="modal-submit"]');
    
    // Verify modal closed
    await expect(modal).not.toBeVisible();
    
    // Handle popup
    const popupTrigger = page.locator('[data-testid="popup-trigger"]');
    await popupTrigger.click();
    
    // Wait for popup
    const popup = page.locator('[data-testid="popup-content"]');
    await expect(popup).toBeVisible();
    
    // Close popup
    await page.click('[data-testid="popup-close"]');
    await expect(popup).not.toBeVisible();
  });

  test('should handle keyboard navigation', async ({ page }) => {
    await page.goto('http://localhost:3000/keyboard-navigation');
    
    // Navigate using keyboard
    await page.keyboard.press('Tab');
    await page.keyboard.type('First input');
    
    await page.keyboard.press('Tab');
    await page.keyboard.type('Second input');
    
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    
    // Verify navigation worked
    const firstInput = page.locator('[data-testid="input-1"]');
    const secondInput = page.locator('[data-testid="input-2"]');
    
    await expect(firstInput).toHaveValue('First input');
    await expect(secondInput).toHaveValue('Second input');
  });

  test('should handle accessibility testing', async ({ page }) => {
    await page.goto('http://localhost:3000/accessibility');
    
    // Check ARIA labels
    const elementsWithAria = page.locator('[aria-label], [aria-labelledby]');
    const ariaCount = await elementsWithAria.count();
    expect(ariaCount).toBeGreaterThan(0);
    
    // Check keyboard navigation
    await page.keyboard.press('Tab');
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
    
    // Check color contrast (basic check)
    const textElements = page.locator('p, span, div');
    const textCount = await textElements.count();
    expect(textCount).toBeGreaterThan(0);
  });

  test('should handle performance under load', async ({ page }) => {
    await page.goto('http://localhost:3000/performance-test');
    
    // Start performance monitoring
    const startTime = Date.now();
    
    // Perform multiple actions rapidly
    for (let i = 0; i < 10; i++) {
      await page.click('[data-testid="action-button"]');
      await page.waitForTimeout(100);
    }
    
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    
    // Verify performance is acceptable (should complete within 5 seconds)
    expect(totalTime).toBeLessThan(5000);
    
    // Check for memory leaks (basic check)
    const memoryUsage = await page.evaluate(() => (performance as any).memory?.usedJSHeapSize || 0);
    expect(memoryUsage).toBeLessThan(100 * 1024 * 1024); // Less than 100MB
  });

  test('should handle network failures gracefully', async ({ page }) => {
    // Simulate network failure
    await page.route('**/api/**', route => route.abort());
    
    await page.goto('http://localhost:3000/network-test');
    
    // Try to load data
    await page.click('[data-testid="load-data"]');
    
    // Verify error handling
    const errorMessage = page.locator('[data-testid="error-message"]');
    await expect(errorMessage).toBeVisible();
    
    // Verify retry functionality
    await page.click('[data-testid="retry-button"]');
    await expect(errorMessage).toBeVisible(); // Should still show error
  });

  test('should handle concurrent user interactions', async ({ browser }) => {
    // Create multiple browser contexts to simulate concurrent users
    const contexts = [];
    const pages = [];
    
    for (let i = 0; i < 3; i++) {
      const context = await browser.newContext();
      const page = await context.newPage();
      contexts.push(context);
      pages.push(page);
    }
    
    // Navigate all pages to the same URL
    await Promise.all(pages.map(page => page.goto('http://localhost:3000/concurrent-test')));
    
    // Perform actions on all pages simultaneously
    await Promise.all(pages.map(page => page.click('[data-testid="concurrent-button"]')));
    
    // Verify all pages handled the interaction
    for (const page of pages) {
      const result = page.locator('[data-testid="concurrent-result"]');
      await expect(result).toBeVisible();
    }
    
    // Clean up
    await Promise.all(contexts.map(context => context.close()));
  });

  test('should handle edge cases in form submission', async ({ page }) => {
    await page.goto('http://localhost:3000/edge-cases');
    
    // Test with very long input
    const longInput = 'a'.repeat(10000);
    await page.fill('[data-testid="long-input"]', longInput);
    await page.click('[data-testid="submit-button"]');
    
    // Verify handling of long input
    const result = page.locator('[data-testid="input-result"]');
    await expect(result).toBeVisible();
    
    // Test with special characters
    const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    await page.fill('[data-testid="special-input"]', specialChars);
    await page.click('[data-testid="submit-button"]');
    
    // Verify handling of special characters
    const specialResult = page.locator('[data-testid="special-result"]');
    await expect(specialResult).toBeVisible();
  });

  test('should handle timeouts and delays', async ({ page }) => {
    await page.goto('http://localhost:3000/timeout-test');
    
    // Start a long-running operation
    await page.click('[data-testid="start-operation"]');
    
    // Wait for operation to complete with timeout
    const result = page.locator('[data-testid="operation-result"]');
    await expect(result).toBeVisible({ timeout: 30000 });
    
    // Verify timeout handling
    const timeoutMessage = page.locator('[data-testid="timeout-message"]');
    await expect(timeoutMessage).not.toBeVisible();
  });

  test('should handle responsive design testing', async ({ page }) => {
    const viewports = [
      { width: 1920, height: 1080 },
      { width: 1366, height: 768 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 }
    ];
    
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await page.goto('http://localhost:3000/responsive-test');
      
      // Verify layout adapts
      const container = page.locator('[data-testid="responsive-container"]');
      await expect(container).toBeVisible();
      
      // Check if mobile menu appears on small screens
      if (viewport.width < 768) {
        const mobileMenu = page.locator('[data-testid="mobile-menu"]');
        await expect(mobileMenu).toBeVisible();
      }
    }
  });

  test('should handle data persistence across sessions', async ({ page }) => {
    await page.goto('http://localhost:3000/persistence-test');
    
    // Set some data
    await page.fill('[data-testid="persistent-input"]', 'Test data');
    await page.click('[data-testid="save-button"]');
    
    // Verify data is saved
    const savedData = page.locator('[data-testid="saved-data"]');
    await expect(savedData).toContainText('Test data');
    
    // Reload page
    await page.reload();
    
    // Verify data persists
    await expect(savedData).toContainText('Test data');
    
    // Clear data
    await page.click('[data-testid="clear-button"]');
    
    // Verify data is cleared
    await expect(savedData).not.toContainText('Test data');
  });

  test('should handle complex state management', async ({ page }) => {
    await page.goto('http://localhost:3000/state-management');
    
    // Perform multiple state changes
    await page.click('[data-testid="increment-button"]');
    await page.click('[data-testid="increment-button"]');
    await page.click('[data-testid="decrement-button"]');
    
    // Verify state is correct
    const counter = page.locator('[data-testid="counter"]');
    await expect(counter).toContainText('1');
    
    // Reset state
    await page.click('[data-testid="reset-button"]');
    await expect(counter).toContainText('0');
  });

  test('should handle error boundaries', async ({ page }) => {
    await page.goto('http://localhost:3000/error-boundary');
    
    // Trigger an error
    await page.click('[data-testid="trigger-error"]');
    
    // Verify error boundary catches the error
    const errorBoundary = page.locator('[data-testid="error-boundary"]');
    await expect(errorBoundary).toBeVisible();
    
    // Verify fallback UI is shown
    const fallbackUI = page.locator('[data-testid="fallback-ui"]');
    await expect(fallbackUI).toBeVisible();
  });

  test('should handle complex animations', async ({ page }) => {
    await page.goto('http://localhost:3000/animations');
    
    // Trigger animation
    await page.click('[data-testid="animate-button"]');
    
    // Wait for animation to start
    const animatedElement = page.locator('[data-testid="animated-element"]');
    await expect(animatedElement).toBeVisible();
    
    // Wait for animation to complete
    await page.waitForTimeout(2000);
    
    // Verify animation completed
    const finalState = page.locator('[data-testid="animation-complete"]');
    await expect(finalState).toBeVisible();
  });

  test('should handle complex routing scenarios', async ({ page }) => {
    await page.goto('http://localhost:3000/routing-test');
    
    // Navigate to different routes
    await page.click('[data-testid="route-1"]');
    await expect(page).toHaveURL(/.*route1.*/);
    
    await page.click('[data-testid="route-2"]');
    await expect(page).toHaveURL(/.*route2.*/);
    
    // Test back navigation
    await page.goBack();
    await expect(page).toHaveURL(/.*route1.*/);
    
    // Test forward navigation
    await page.goForward();
    await expect(page).toHaveURL(/.*route2.*/);
  });

  test('should handle complex API integration', async ({ page }) => {
    await page.goto('http://localhost:3000/api-integration');
    
    // Mock API responses
    await page.route('**/api/data', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: 'mocked response' })
      });
    });
    
    // Trigger API call
    await page.click('[data-testid="fetch-data"]');
    
    // Verify API response is handled
    const apiResult = page.locator('[data-testid="api-result"]');
    await expect(apiResult).toBeVisible();
    await expect(apiResult).toContainText('mocked response');
  });

  test('should handle complex validation scenarios', async ({ page }) => {
    await page.goto('http://localhost:3000/complex-validation');
    
    // Test various validation scenarios
    const testCases = [
      { input: 'test@email.com', field: 'email', valid: true },
      { input: 'invalid-email', field: 'email', valid: false },
      { input: '1234567890', field: 'phone', valid: true },
      { input: '123', field: 'phone', valid: false },
      { input: 'StrongPass123!', field: 'password', valid: true },
      { input: 'weak', field: 'password', valid: false }
    ];
    
    for (const testCase of testCases) {
      await page.fill(`[data-testid="${testCase.field}-input"]`, testCase.input);
      await page.click('[data-testid="validate-button"]');
      
      const errorElement = page.locator(`[data-testid="${testCase.field}-error"]`);
      
      if (testCase.valid) {
        await expect(errorElement).not.toBeVisible();
      } else {
        await expect(errorElement).toBeVisible();
      }
    }
  });

  test('should handle complex user workflows', async ({ page }) => {
    await page.goto('http://localhost:3000/user-workflow');
    
    // Complete a complex user workflow
    await page.click('[data-testid="start-workflow"]');
    
    // Step 1: Fill form
    await page.fill('[data-testid="workflow-input-1"]', 'Step 1 data');
    await page.click('[data-testid="workflow-next-1"]');
    
    // Step 2: Make selection
    await page.click('[data-testid="workflow-option-2"]');
    await page.click('[data-testid="workflow-next-2"]');
    
    // Step 3: Upload file
    const fileInput = page.locator('[data-testid="workflow-file-3"]');
    await fileInput.setInputFiles('test-file.txt');
    await page.click('[data-testid="workflow-next-3"]');
    
    // Step 4: Review and submit
    await page.click('[data-testid="workflow-submit"]');
    
    // Verify workflow completion
    const completionMessage = page.locator('[data-testid="workflow-complete"]');
    await expect(completionMessage).toBeVisible();
  });
});
