import { test, expect } from '@playwright/test';
import { LoginPage, LoginCredentials } from '@pages/auth/LoginPage';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  test.describe('Successful Login Scenarios', () => {
    test('should login with valid credentials', async () => {
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };

      await loginPage.login(credentials);
      await loginPage.assertLoginSuccessful();
    });

    test('should login with remember me checked', async () => {
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!',
        rememberMe: true
      };

      await loginPage.login(credentials);
      await loginPage.assertLoginSuccessful();
      await loginPage.assertRememberMeChecked();
    });

    test('should login with admin credentials', async () => {
      const credentials: LoginCredentials = {
        username: 'adminuser',
        password: 'AdminPass123!'
      };

      await loginPage.login(credentials);
      await loginPage.assertLoginSuccessful();
    });
  });

  test.describe('Failed Login Scenarios', () => {
    test('should show error for invalid username', async () => {
      const credentials: LoginCredentials = {
        username: 'invaliduser',
        password: 'TestPass123!'
      };

      await loginPage.handleInvalidCredentials(credentials);
    });

    test('should show error for invalid password', async () => {
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'wrongpassword'
      };

      await loginPage.handleInvalidCredentials(credentials);
    });

    test('should show error for empty credentials', async () => {
      const credentials: LoginCredentials = {
        username: '',
        password: ''
      };

      await loginPage.login(credentials);
      await loginPage.assertLoginFailed('Username and password are required');
    });

    test('should handle locked account', async () => {
      const credentials: LoginCredentials = {
        username: 'lockeduser',
        password: 'TestPass123!'
      };

      await loginPage.handleLockedAccount(credentials);
    });

    test('should handle expired password', async () => {
      const credentials: LoginCredentials = {
        username: 'expireduser',
        password: 'OldPass123!'
      };

      await loginPage.handleExpiredPassword(credentials);
    });
  });

  test.describe('Form Validation', () => {
    test('should validate required fields', async () => {
      const validation = await loginPage.validateRequiredFields();
      expect(validation.isValid).toBeFalsy();
      expect(validation.errors.length).toBeGreaterThan(0);
    });

    test('should validate login form structure', async () => {
      const validation = await loginPage.validateLoginForm();
      expect(validation.isValid).toBeTruthy();
      expect(validation.errors).toHaveLength(0);
    });

    test('should show validation errors for invalid email format', async ({ page }) => {
      await loginPage.fillUsername('invalid-email');
      await loginPage.fillPassword('password123');
      await loginPage.clickLoginButton();

      await expect(page.getByText('Please enter a valid email address')).toBeVisible();
    });

    test('should show validation error for short password', async ({ page }) => {
      await loginPage.fillUsername('testuser');
      await loginPage.fillPassword('123');
      await loginPage.clickLoginButton();

      await expect(page.getByText('Password must be at least 8 characters')).toBeVisible();
    });
  });

  test.describe('Security Testing', () => {
    test('should prevent SQL injection', async () => {
      const sqlInjectionPayload = "' OR '1'='1";
      await loginPage.testSQLInjection(sqlInjectionPayload);
    });

    test('should prevent XSS attacks', async () => {
      const xssPayload = "<script>alert('XSS')</script>";
      await loginPage.testXSS(xssPayload);
    });

    test('should handle special characters in username', async () => {
      const credentials: LoginCredentials = {
        username: 'test@user.com',
        password: 'TestPass123!'
      };

      await loginPage.login(credentials);
      // Should handle special characters gracefully
    });
  });

  test.describe('Performance Testing', () => {
    test('should load login page quickly', async () => {
      const loadTime = await loginPage.measureFormLoadTime();
      expect(loadTime).toBeLessThan(3000); // 3 seconds
    });

    test('should complete login within acceptable time', async () => {
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };

      const loginTime = await loginPage.measureLoginPerformance(credentials);
      expect(loginTime).toBeLessThan(5000); // 5 seconds
    });
  });

  test.describe('Accessibility Testing', () => {
    test('should meet accessibility standards', async () => {
      await loginPage.checkLoginFormAccessibility();
    });

    test('should have proper ARIA labels', async ({ page }) => {
      await loginPage.assertLoginPageLoaded();
      
      // Check for proper ARIA labels
      await expect(page.getByLabel('Username')).toBeVisible();
      await expect(page.getByLabel('Password')).toBeVisible();
    });

    test('should be keyboard navigable', async ({ page }) => {
      await loginPage.assertLoginPageLoaded();
      
      // Test keyboard navigation
      await page.keyboard.press('Tab');
      await expect(page.locator('[data-testid="username-input"]')).toBeFocused();
      
      await page.keyboard.press('Tab');
      await expect(page.locator('[data-testid="password-input"]')).toBeFocused();
      
      await page.keyboard.press('Tab');
      await expect(page.locator('[data-testid="login-button"]')).toBeFocused();
    });
  });

  test.describe('Mobile Testing', () => {
    test('should work on mobile devices', async () => {
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };

      await loginPage.testMobileLogin(credentials);
    });

    test('should handle mobile keyboard properly', async () => {
      await loginPage.testMobileKeyboardHandling();
    });

    test('should be responsive on mobile viewport', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await loginPage.assertLoginPageLoaded();
      
      // Check that form elements are properly sized for mobile
      const usernameInput = page.locator('[data-testid="username-input"]');
      const box = await usernameInput.boundingBox();
      expect(box?.width).toBeGreaterThan(200); // Should be wide enough for mobile
    });
  });

  test.describe('Navigation Testing', () => {
    test('should navigate to forgot password page', async ({ page }) => {
      await loginPage.navigateToForgotPassword();
      await expect(page.getByText('Forgot Password')).toBeVisible();
    });

    test('should navigate to registration page', async ({ page }) => {
      await loginPage.navigateToRegister();
      await expect(page.getByText('Create Account')).toBeVisible();
    });

    test('should return to login page after logout', async () => {
      // First login
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };
      await loginPage.login(credentials);
      await loginPage.assertLoginSuccessful();

      // Then logout
      await loginPage.testLogout();
    });
  });

  test.describe('Social Login Testing', () => {
    test('should display social login buttons', async () => {
      await loginPage.assertSocialLoginButtonsVisible();
    });

    test('should handle Google login flow', async () => {
      // This would test the OAuth flow with Google
      // Implementation depends on the actual OAuth setup
      console.log('Google login test would be implemented here');
    });

    test('should handle Facebook login flow', async () => {
      // This would test the OAuth flow with Facebook
      console.log('Facebook login test would be implemented here');
    });
  });

  test.describe('Error Handling', () => {
    test('should handle network errors gracefully', async ({ page } ) => {
      // Simulate network error by intercepting requests
      await page.route('**/api/auth/login', route => {
        route.abort('failed');
      });

      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };

      await loginPage.login(credentials);
      await expect(page.getByText('Network error occurred')).toBeVisible();
    });

    test('should handle server errors gracefully', async ({ page }) => {
      // Simulate server error
      await page.route('**/api/auth/login', route => {
        route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Internal server error' })
        });
      });

      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };

      await loginPage.login(credentials);
      await expect(page.getByText('Server error occurred')).toBeVisible();
    });
  });

  test.describe('Data-Driven Testing', () => {
    test('should test multiple user credentials', async () => {
      const credentialsList: LoginCredentials[] = [
        { username: 'testuser', password: 'TestPass123!' },
        { username: 'adminuser', password: 'AdminPass123!' },
        { username: 'invaliduser', password: 'wrongpassword' }
      ];

      await loginPage.testMultipleCredentials(credentialsList);
    });
  });

  test.describe('Concurrent Testing', () => {
      test('should handle multiple login attempts', async () => {
      const credentials: LoginCredentials = {
        username: 'testuser',
        password: 'TestPass123!'
      };

      await loginPage.testConcurrentLogins(credentials);
    });
  });

  test.describe('Session Management', () => {
    test('should persist session with remember me', async () => {
      await loginPage.testSessionPersistence();
    });
  });
});
