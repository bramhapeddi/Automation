import { BasePage } from '@pages/base/BasePage';
import { expect } from '@playwright/test';

export class SettingsPage extends BasePage {
  // ==================== Locators ====================

  // General settings
  readonly generalSection = this.byTestId('general-settings');
  readonly siteNameInput = this.byTestId('site-name');
  readonly siteDescriptionInput = this.byTestId('site-description');
  readonly timezoneSelect = this.byTestId('timezone-select');
  readonly dateFormatSelect = this.byTestId('date-format-select');
  readonly languageSelect = this.byTestId('language-select');

  // Email settings
  readonly emailSection = this.byTestId('email-settings');
  readonly smtpHostInput = this.byTestId('smtp-host');
  readonly smtpPortInput = this.byTestId('smtp-port');
  readonly smtpUsernameInput = this.byTestId('smtp-username');
  readonly smtpPasswordInput = this.byTestId('smtp-password');
  readonly fromEmailInput = this.byTestId('from-email');
  readonly fromNameInput = this.byTestId('from-name');
  readonly testEmailButton = this.byTestId('test-email');

  // Security settings
  readonly securitySection = this.byTestId('security-settings');
  readonly sessionTimeoutInput = this.byTestId('session-timeout');
  readonly maxLoginAttemptsInput = this.byTestId('max-login-attempts');
  readonly passwordExpiryDaysInput = this.byTestId('password-expiry-days');
  readonly requireTwoFactorCheckbox = this.byTestId('require-two-factor');
  readonly enableCaptchaCheckbox = this.byTestId('enable-captcha');

  // Notification settings
  readonly notificationSection = this.byTestId('notification-settings');
  readonly emailNotificationsCheckbox = this.byTestId('email-notifications');
  readonly smsNotificationsCheckbox = this.byTestId('sms-notifications');
  readonly pushNotificationsCheckbox = this.byTestId('push-notifications');
  readonly notificationSoundCheckbox = this.byTestId('notification-sound');

  // Integration settings
  readonly integrationSection = this.byTestId('integration-settings');
  readonly googleAnalyticsInput = this.byTestId('google-analytics');
  readonly facebookPixelInput = this.byTestId('facebook-pixel');
  readonly stripeKeyInput = this.byTestId('stripe-key');
  readonly paypalKeyInput = this.byTestId('paypal-key');

  // Backup settings
  readonly backupSection = this.byTestId('backup-settings');
  readonly autoBackupCheckbox = this.byTestId('auto-backup');
  readonly backupFrequencySelect = this.byTestId('backup-frequency');
  readonly backupRetentionInput = this.byTestId('backup-retention');
  readonly backupNowButton = this.byTestId('backup-now');

  // Action buttons
  readonly saveSettingsButton = this.byTestId('save-settings');
  readonly resetSettingsButton = this.byTestId('reset-settings');
  readonly exportSettingsButton = this.byTestId('export-settings');
  readonly importSettingsButton = this.byTestId('import-settings');

  // ==================== General Settings Methods ====================

  async updateGeneralSettings(settings: {
    siteName?: string;
    siteDescription?: string;
    timezone?: string;
    dateFormat?: string;
    language?: string;
  }): Promise<void> {
    if (settings.siteName) {
      await this.fill(this.siteNameInput, settings.siteName);
    }
    if (settings.siteDescription) {
      await this.fill(this.siteDescriptionInput, settings.siteDescription);
    }
    if (settings.timezone) {
      await this.selectOption(this.timezoneSelect, settings.timezone);
    }
    if (settings.dateFormat) {
      await this.selectOption(this.dateFormatSelect, settings.dateFormat);
    }
    if (settings.language) {
      await this.selectOption(this.languageSelect, settings.language);
    }
  }

  async getGeneralSettings(): Promise<{
    siteName: string;
    siteDescription: string;
    timezone: string;
    dateFormat: string;
    language: string;
  }> {
    return {
      siteName: await this.getElementValue(this.siteNameInput),
      siteDescription: await this.getElementValue(this.siteDescriptionInput),
      timezone: await this.getElementValue(this.timezoneSelect),
      dateFormat: await this.getElementValue(this.dateFormatSelect),
      language: await this.getElementValue(this.languageSelect)
    };
  }

  // ==================== Email Settings Methods ====================

  async configureEmailSettings(config: {
    smtpHost: string;
    smtpPort: string;
    smtpUsername: string;
    smtpPassword: string;
    fromEmail: string;
    fromName: string;
  }): Promise<void> {
    await this.fill(this.smtpHostInput, config.smtpHost);
    await this.fill(this.smtpPortInput, config.smtpPort);
    await this.fill(this.smtpUsernameInput, config.smtpUsername);
    await this.fill(this.smtpPasswordInput, config.smtpPassword);
    await this.fill(this.fromEmailInput, config.fromEmail);
    await this.fill(this.fromNameInput, config.fromName);
  }

  async testEmailConfiguration(): Promise<void> {
    await this.click(this.testEmailButton);
    await this.assertToast('Test email sent successfully');
  }

  // ==================== Security Settings Methods ====================

  async updateSecuritySettings(settings: {
    sessionTimeout?: number;
    maxLoginAttempts?: number;
    passwordExpiryDays?: number;
    requireTwoFactor?: boolean;
    enableCaptcha?: boolean;
  }): Promise<void> {
    if (settings.sessionTimeout) {
      await this.fill(this.sessionTimeoutInput, settings.sessionTimeout.toString());
    }
    if (settings.maxLoginAttempts) {
      await this.fill(this.maxLoginAttemptsInput, settings.maxLoginAttempts.toString());
    }
    if (settings.passwordExpiryDays) {
      await this.fill(this.passwordExpiryDaysInput, settings.passwordExpiryDays.toString());
    }
    if (settings.requireTwoFactor !== undefined) {
      const isChecked = await this.requireTwoFactorCheckbox.isChecked();
      if (settings.requireTwoFactor !== isChecked) {
        await this.click(this.requireTwoFactorCheckbox);
      }
    }
    if (settings.enableCaptcha !== undefined) {
      const isChecked = await this.enableCaptchaCheckbox.isChecked();
      if (settings.enableCaptcha !== isChecked) {
        await this.click(this.enableCaptchaCheckbox);
      }
    }
  }

  // ==================== Notification Settings Methods ====================

  async updateNotificationSettings(settings: {
    emailNotifications?: boolean;
    smsNotifications?: boolean;
    pushNotifications?: boolean;
    notificationSound?: boolean;
  }): Promise<void> {
    if (settings.emailNotifications !== undefined) {
      const isChecked = await this.emailNotificationsCheckbox.isChecked();
      if (settings.emailNotifications !== isChecked) {
        await this.click(this.emailNotificationsCheckbox);
      }
    }
    if (settings.smsNotifications !== undefined) {
      const isChecked = await this.smsNotificationsCheckbox.isChecked();
      if (settings.smsNotifications !== isChecked) {
        await this.click(this.smsNotificationsCheckbox);
      }
    }
    if (settings.pushNotifications !== undefined) {
      const isChecked = await this.pushNotificationsCheckbox.isChecked();
      if (settings.pushNotifications !== isChecked) {
        await this.click(this.pushNotificationsCheckbox);
      }
    }
    if (settings.notificationSound !== undefined) {
      const isChecked = await this.notificationSoundCheckbox.isChecked();
      if (settings.notificationSound !== isChecked) {
        await this.click(this.notificationSoundCheckbox);
      }
    }
  }

  // ==================== Integration Settings Methods ====================

  async updateIntegrationSettings(settings: {
    googleAnalytics?: string;
    facebookPixel?: string;
    stripeKey?: string;
    paypalKey?: string;
  }): Promise<void> {
    if (settings.googleAnalytics) {
      await this.fill(this.googleAnalyticsInput, settings.googleAnalytics);
    }
    if (settings.facebookPixel) {
      await this.fill(this.facebookPixelInput, settings.facebookPixel);
    }
    if (settings.stripeKey) {
      await this.fill(this.stripeKeyInput, settings.stripeKey);
    }
    if (settings.paypalKey) {
      await this.fill(this.paypalKeyInput, settings.paypalKey);
    }
  }

  // ==================== Backup Settings Methods ====================

  async configureBackupSettings(settings: {
    autoBackup?: boolean;
    backupFrequency?: string;
    backupRetention?: number;
  }): Promise<void> {
    if (settings.autoBackup !== undefined) {
      const isChecked = await this.autoBackupCheckbox.isChecked();
      if (settings.autoBackup !== isChecked) {
        await this.click(this.autoBackupCheckbox);
      }
    }
    if (settings.backupFrequency) {
      await this.selectOption(this.backupFrequencySelect, settings.backupFrequency);
    }
    if (settings.backupRetention) {
      await this.fill(this.backupRetentionInput, settings.backupRetention.toString());
    }
  }

  async createBackup(): Promise<void> {
    await this.click(this.backupNowButton);
    await this.assertToast('Backup created successfully');
  }

  // ==================== Settings Management Methods ====================

  async saveAllSettings(): Promise<void> {
    await this.click(this.saveSettingsButton);
    await this.assertToast('Settings saved successfully');
  }

  async resetToDefaults(): Promise<void> {
    await this.click(this.resetSettingsButton);
    
    // Confirm reset in modal
    const confirmButton = this.page.getByRole('button', { name: /confirm|yes/i });
    await this.click(confirmButton);
    
    await this.assertToast('Settings reset to defaults');
  }

  async exportSettings(): Promise<string> {
    await this.click(this.exportSettingsButton);
    
    // Wait for download
    const downloadPromise = this.page.waitForEvent('download');
    const download = await downloadPromise;
    
    return download.suggestedFilename();
  }

  async importSettings(filePath: string): Promise<void> {
    const fileChooserPromise = this.page.waitForEvent('filechooser');
    await this.click(this.importSettingsButton);
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filePath);
    
    await this.assertToast('Settings imported successfully');
  }

  // ==================== Validation Methods ====================

  async validateEmailSettings(): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];
    
    const smtpHost = await this.getElementValue(this.smtpHostInput);
    const smtpPort = await this.getElementValue(this.smtpPortInput);
    const fromEmail = await this.getElementValue(this.fromEmailInput);
    
    if (!smtpHost) {
      errors.push('SMTP Host is required');
    }
    if (!smtpPort || isNaN(Number(smtpPort))) {
      errors.push('SMTP Port must be a valid number');
    }
    if (!fromEmail || !this.isValidEmail(fromEmail)) {
      errors.push('From Email must be a valid email address');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  async validateSecuritySettings(): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];
    
    const sessionTimeout = await this.getElementValue(this.sessionTimeoutInput);
    const maxLoginAttempts = await this.getElementValue(this.maxLoginAttemptsInput);
    
    if (sessionTimeout && (isNaN(Number(sessionTimeout)) || Number(sessionTimeout) < 1)) {
      errors.push('Session timeout must be a positive number');
    }
    if (maxLoginAttempts && (isNaN(Number(maxLoginAttempts)) || Number(maxLoginAttempts) < 1)) {
      errors.push('Max login attempts must be a positive number');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // ==================== Assertions ====================

  async assertSettingsPageLoaded(): Promise<void> {
    await this.assertElementVisible(this.generalSection);
    await this.assertElementVisible(this.emailSection);
    await this.assertElementVisible(this.securitySection);
    await this.assertElementVisible(this.notificationSection);
  }

  async assertSettingsSaved(): Promise<void> {
    await this.assertToast('Settings saved successfully');
  }

  async assertBackupCreated(): Promise<void> {
    await this.assertToast('Backup created successfully');
  }

  // ==================== Error Handling ====================

  async handleSettingsError(): Promise<void> {
    const errorElement = this.page.getByTestId('settings-error');
    if (await errorElement.isVisible()) {
      const errorMessage = await this.getElementText(errorElement);
      console.error(`Settings error: ${errorMessage}`);
      await this.takeScreenshot('settings-error');
    }
  }

  // ==================== Performance Testing ====================

  async measureSettingsLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.goto('/settings');
    await this.waitForLoadState('networkidle');
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureSettingsSaveTime(): Promise<number> {
    const startTime = Date.now();
    await this.saveAllSettings();
    const endTime = Date.now();
    return endTime - startTime;
  }

  // ==================== Accessibility Testing ====================

  async assertSettingsAccessible(): Promise<void> {
    // Check for proper form structure
    const formSections = this.page.locator('fieldset, section');
    const sectionCount = await formSections.count();
    expect(sectionCount).toBeGreaterThan(0);

    // Check for proper labels
    const formLabels = this.page.locator('label');
    const labelCount = await formLabels.count();
    expect(labelCount).toBeGreaterThan(0);

    // Check for proper focus management
    await this.siteNameInput.focus();
    await this.assertElementVisible(this.page.locator(':focus'));
  }
}

