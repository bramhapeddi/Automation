import { BasePage } from '../base/BasePage';
import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export interface LoginCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginValidation {
  isValid: boolean;
  errors: string[];
}

export class LoginPage extends BasePage {
  // ==================== Locators ====================

  private get usernameInput(): Locator {
    return this.byTestId('username-input');
  }

  private get passwordInput(): Locator {
    return this.byTestId('password-input');
  }

  private get loginButton(): Locator {
    return this.byTestId('login-button');
  }

  private get rememberMeCheckbox(): Locator {
    return this.byTestId('remember-me-checkbox');
  }

  private get forgotPasswordLink(): Locator {
    return this.byTestId('forgot-password-link');
  }

  private get registerLink(): Locator {
    return this.byTestId('register-link');
  }

  private get errorMessage(): Locator {
    return this.byTestId('error-message');
  }

  // private get successMessage(): Locator {
  //   return this.byTestId('success-message');
  // }

  private get loginForm(): Locator {
    return this.byTestId('login-form');
  }

  private get socialLoginButtons(): Locator {
    return this.byTestId('social-login-buttons');
  }

  private get googleLoginButton(): Locator {
    return this.byTestId('google-login-button');
  }

  private get facebookLoginButton(): Locator {
    return this.byTestId('facebook-login-button');
  }

  private get linkedinLoginButton(): Locator {
    return this.byTestId('linkedin-login-button');
  }

  // ==================== Navigation Methods ====================

  async navigateToLoginPage(): Promise<void> {
    await this.goto('/login');
    await this.waitForLoadState('networkidle');
  }

  async navigateToForgotPassword(): Promise<void> {
    await this.click(this.forgotPasswordLink);
  }

  async navigateToRegister(): Promise<void> {
    await this.click(this.registerLink);
  }

  // ==================== Login Methods ====================

  async login(credentials: LoginCredentials): Promise<void> {
    await this.fillUsername(credentials.username);
    await this.fillPassword(credentials.password);
    
    if (credentials.rememberMe) {
      await this.checkRememberMe();
    }

    await this.clickLoginButton();
  }

  async fillUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  async checkRememberMe(): Promise<void> {
    await this.check(this.rememberMeCheckbox);
  }

  async uncheckRememberMe(): Promise<void> {
    await this.uncheck(this.rememberMeCheckbox);
  }

  // ==================== Social Login Methods ====================

  async loginWithGoogle(): Promise<void> {
    await this.click(this.googleLoginButton);
    // Handle OAuth popup
    // const popup = await this.switchToPopup();
    // Additional OAuth flow handling would go here
  }

  async loginWithFacebook(): Promise<void> {
    await this.click(this.facebookLoginButton);
    // const popup = await this.switchToPopup();
    // Additional OAuth flow handling would go here
  }

  async loginWithLinkedIn(): Promise<void> {
    await this.click(this.linkedinLoginButton);
    // const popup = await this.switchToPopup();
    // Additional OAuth flow handling would go here
  }

  // ==================== Validation Methods ====================

  async validateLoginForm(): Promise<LoginValidation> {
    const errors: string[] = [];

    // Check if form elements are present
    if (!(await this.usernameInput.isVisible())) {
      errors.push('Username input is not visible');
    }

    if (!(await this.passwordInput.isVisible())) {
      errors.push('Password input is not visible');
    }

    if (!(await this.loginButton.isVisible())) {
      errors.push('Login button is not visible');
    }

    // Check if form is enabled
    if (!(await this.loginButton.isEnabled())) {
      errors.push('Login button is disabled');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  async validateRequiredFields(): Promise<LoginValidation> {
    const errors: string[] = [];

    // Try to submit empty form
    await this.clickLoginButton();

    // Check for validation messages
    const usernameError = this.page.locator('[data-testid="username-error"]');
    const passwordError = this.page.locator('[data-testid="password-error"]');

    if (await usernameError.isVisible()) {
      errors.push('Username validation error: ' + await usernameError.textContent());
    }

    if (await passwordError.isVisible()) {
      errors.push('Password validation error: ' + await passwordError.textContent());
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // ==================== Assertion Methods ====================

  async assertLoginPageLoaded(): Promise<void> {
    await this.assertElementVisible(this.loginForm);
    await this.assertElementVisible(this.usernameInput);
    await this.assertElementVisible(this.passwordInput);
    await this.assertElementVisible(this.loginButton);
  }

  async assertLoginSuccessful(): Promise<void> {
    await this.assertUrlContains('/dashboard');
    await this.assertToast('Login successful');
  }

  async assertLoginFailed(errorMessage?: string): Promise<void> {
    if (errorMessage) {
      await this.assertTextContains(this.errorMessage, errorMessage);
    } else {
      await this.assertElementVisible(this.errorMessage);
    }
  }

  async assertRememberMeChecked(): Promise<void> {
    await this.assertElementChecked(this.rememberMeCheckbox);
  }

  async assertRememberMeUnchecked(): Promise<void> {
    await this.assertElementNotChecked(this.rememberMeCheckbox);
  }

  async assertSocialLoginButtonsVisible(): Promise<void> {
    await this.assertElementVisible(this.socialLoginButtons);
    await this.assertElementVisible(this.googleLoginButton);
    await this.assertElementVisible(this.facebookLoginButton);
    await this.assertElementVisible(this.linkedinLoginButton);
  }

  // ==================== Error Handling Methods ====================

  async handleInvalidCredentials(credentials: LoginCredentials): Promise<void> {
    await this.login(credentials);
    await this.assertLoginFailed('Invalid username or password');
  }

  async handleLockedAccount(credentials: LoginCredentials): Promise<void> {
    await this.login(credentials);
    await this.assertLoginFailed('Account is locked');
  }

  async handleExpiredPassword(credentials: LoginCredentials): Promise<void> {
    await this.login(credentials);
    await this.assertLoginFailed('Password has expired');
  }

  // ==================== Security Testing Methods ====================

  async testSQLInjection(username: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword('password123');
    await this.clickLoginButton();
    
    // Should not show server error
    await this.assertElementHidden(this.page.locator('[data-testid="server-error"]'));
  }

  async testXSS(username: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword('password123');
    await this.clickLoginButton();
    
    // Should not execute scripts
    const scriptContent = await this.page.evaluate(() => {
      return document.querySelector('script')?.textContent || '';
    });
    expect(scriptContent).toBe('');
  }

  // ==================== Performance Testing Methods ====================

  async measureLoginPerformance(credentials: LoginCredentials): Promise<number> {
    const startTime = Date.now();
    await this.login(credentials);
    await this.assertLoginSuccessful();
    return Date.now() - startTime;
  }

  async measureFormLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.navigateToLoginPage();
    await this.assertLoginPageLoaded();
    return Date.now() - startTime;
  }

  // ==================== Accessibility Testing Methods ====================

  async checkLoginFormAccessibility(): Promise<void> {
    // Check ARIA labels
    await this.assertAriaLabel(this.usernameInput, 'Username');
    await this.assertAriaLabel(this.passwordInput, 'Password');
    await this.assertAriaLabel(this.loginButton, 'Sign in');

    // Check form structure
    await this.assertElementVisible(this.byRole('form', { name: 'Login form' }));
  }

  // ==================== Mobile Testing Methods ====================

  async testMobileLogin(credentials: LoginCredentials): Promise<void> {
    // Test on mobile viewport
    await this.page.setViewportSize({ width: 375, height: 667 });
    
    await this.login(credentials);
    await this.assertLoginSuccessful();
  }

  async testMobileKeyboardHandling(): Promise<void> {
    await this.page.setViewportSize({ width: 375, height: 667 });
    
    await this.click(this.usernameInput);
    await this.typeText('testuser');
    
    // Verify keyboard appears and input works
    await this.assertValue(this.usernameInput, 'testuser');
  }

  // ==================== Advanced Testing Methods ====================

  async testConcurrentLogins(credentials: LoginCredentials): Promise<void> {
    // Simulate multiple login attempts
    const promises = Array(5).fill(null).map(() => this.login(credentials));
    
    try {
      await Promise.all(promises);
    } catch (error) {
      // Expected behavior - should handle concurrent requests
      console.log('Concurrent login test completed');
    }
  }

  async testSessionPersistence(): Promise<void> {
    // Login and check if session persists
    const credentials: LoginCredentials = {
      username: 'testuser',
      password: 'password123',
      rememberMe: true
    };

    await this.login(credentials);
    await this.assertLoginSuccessful();

    // Refresh page
    await this.page.reload();
    
    // Should still be logged in
    await this.assertUrlContains('/dashboard');
  }

  async testLogout(): Promise<void> {
    // Navigate to logout
    await this.goto('/logout');
    
    // Should redirect to login page
    await this.assertUrlContains('/login');
    await this.assertLoginPageLoaded();
  }

  // ==================== Data-Driven Testing Methods ====================

  async testMultipleCredentials(credentialsList: LoginCredentials[]): Promise<void> {
    for (const credentials of credentialsList) {
      await this.navigateToLoginPage();
      await this.login(credentials);
      
      if (credentials.username === 'validuser' && credentials.password === 'validpass') {
        await this.assertLoginSuccessful();
      } else {
        await this.assertLoginFailed();
      }
    }
  }

  // ==================== Debug Methods ====================

  async debugLoginFlow(credentials: LoginCredentials): Promise<void> {
    console.log('Starting login flow debug...');
    
    await this.navigateToLoginPage();
    console.log('Login page loaded');
    
    await this.fillUsername(credentials.username);
    console.log('Username filled');
    
    await this.fillPassword(credentials.password);
    console.log('Password filled');
    
    await this.clickLoginButton();
    console.log('Login button clicked');
    
    // Wait and check result
    await this.page.waitForTimeout(2000);
    console.log('Current URL:', this.page.url());
    console.log('Page title:', await this.page.title());
  }
}
