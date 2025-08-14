import { BasePage } from '@pages/base/BasePage';
import { expect } from '@playwright/test';

export class ProfilePage extends BasePage {
  // ==================== Locators ====================

  // Profile form elements
  readonly profileForm = this.byTestId('profile-form');
  readonly firstNameInput = this.byTestId('first-name');
  readonly lastNameInput = this.byTestId('last-name');
  readonly emailInput = this.byTestId('email');
  readonly phoneInput = this.byTestId('phone');
  readonly bioTextarea = this.byTestId('bio');
  readonly saveButton = this.byTestId('save-profile');
  readonly cancelButton = this.byTestId('cancel-profile');

  // Avatar section
  readonly avatarSection = this.byTestId('avatar-section');
  readonly avatarImage = this.byTestId('avatar-image');
  readonly uploadAvatarButton = this.byTestId('upload-avatar');
  readonly removeAvatarButton = this.byTestId('remove-avatar');

  // Password change section
  readonly passwordSection = this.byTestId('password-section');
  readonly currentPasswordInput = this.byTestId('current-password');
  readonly newPasswordInput = this.byTestId('new-password');
  readonly confirmPasswordInput = this.byTestId('confirm-password');
  readonly changePasswordButton = this.byTestId('change-password');

  // Preferences section
  readonly preferencesSection = this.byTestId('preferences-section');
  readonly emailNotificationsCheckbox = this.byTestId('email-notifications');
  readonly smsNotificationsCheckbox = this.byTestId('sms-notifications');
  readonly languageDropdown = this.byTestId('language-dropdown');
  readonly timezoneDropdown = this.byTestId('timezone-dropdown');

  // Security section
  readonly securitySection = this.byTestId('security-section');
  readonly twoFactorToggle = this.byTestId('two-factor-toggle');
  readonly sessionTimeoutInput = this.byTestId('session-timeout');

  // ==================== Profile Management Methods ====================

  async fillProfileForm(profileData: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    bio?: string;
  }): Promise<void> {
    if (profileData.firstName) {
      await this.fill(this.firstNameInput, profileData.firstName);
    }
    if (profileData.lastName) {
      await this.fill(this.lastNameInput, profileData.lastName);
    }
    if (profileData.email) {
      await this.fill(this.emailInput, profileData.email);
    }
    if (profileData.phone) {
      await this.fill(this.phoneInput, profileData.phone);
    }
    if (profileData.bio) {
      await this.fill(this.bioTextarea, profileData.bio);
    }
  }

  async saveProfile(): Promise<void> {
    await this.click(this.saveButton);
    await this.assertToast('Profile updated successfully');
  }

  async cancelProfileChanges(): Promise<void> {
    await this.click(this.cancelButton);
    await this.assertUrlContains('profile');
  }

  async getProfileData(): Promise<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    bio: string;
  }> {
    return {
      firstName: await this.getElementValue(this.firstNameInput),
      lastName: await this.getElementValue(this.lastNameInput),
      email: await this.getElementValue(this.emailInput),
      phone: await this.getElementValue(this.phoneInput),
      bio: await this.getElementValue(this.bioTextarea)
    };
  }

  // ==================== Avatar Management Methods ====================

  async uploadAvatar(filePath: string): Promise<void> {
    const fileChooserPromise = this.page.waitForEvent('filechooser');
    await this.click(this.uploadAvatarButton);
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filePath);
    await this.assertToast('Avatar uploaded successfully');
  }

  async removeAvatar(): Promise<void> {
    await this.click(this.removeAvatarButton);
    await this.assertToast('Avatar removed successfully');
  }

  async assertAvatarVisible(): Promise<void> {
    await this.assertElementVisible(this.avatarImage);
  }

  // ==================== Password Change Methods ====================

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await this.fill(this.currentPasswordInput, currentPassword);
    await this.fill(this.newPasswordInput, newPassword);
    await this.fill(this.confirmPasswordInput, newPassword);
    await this.click(this.changePasswordButton);
    await this.assertToast('Password changed successfully');
  }

  async assertPasswordChangeError(expectedError: string): Promise<void> {
    const errorElement = this.page.getByTestId('password-error');
    await this.assertElementVisible(errorElement);
    await this.assertTextContent(errorElement, expectedError);
  }

  // ==================== Preferences Methods ====================

  async setEmailNotifications(enabled: boolean): Promise<void> {
    const isChecked = await this.emailNotificationsCheckbox.isChecked();
    if (enabled !== isChecked) {
      await this.click(this.emailNotificationsCheckbox);
    }
  }

  async setSmsNotifications(enabled: boolean): Promise<void> {
    const isChecked = await this.smsNotificationsCheckbox.isChecked();
    if (enabled !== isChecked) {
      await this.click(this.smsNotificationsCheckbox);
    }
  }

  async selectLanguage(language: string): Promise<void> {
    await this.click(this.languageDropdown);
    const languageOption = this.page.getByRole('option', { name: language });
    await this.click(languageOption);
  }

  async selectTimezone(timezone: string): Promise<void> {
    await this.click(this.timezoneDropdown);
    const timezoneOption = this.page.getByRole('option', { name: timezone });
    await this.click(timezoneOption);
  }

  // ==================== Security Methods ====================

  async enableTwoFactor(): Promise<void> {
    const isEnabled = await this.twoFactorToggle.isChecked();
    if (!isEnabled) {
      await this.click(this.twoFactorToggle);
      await this.assertToast('Two-factor authentication enabled');
    }
  }

  async disableTwoFactor(): Promise<void> {
    const isEnabled = await this.twoFactorToggle.isChecked();
    if (isEnabled) {
      await this.click(this.twoFactorToggle);
      await this.assertToast('Two-factor authentication disabled');
    }
  }

  async setSessionTimeout(minutes: number): Promise<void> {
    await this.fill(this.sessionTimeoutInput, minutes.toString());
  }

  // ==================== Validation Methods ====================

  async validateEmailFormat(email: string): Promise<boolean> {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  async validatePhoneFormat(phone: string): Promise<boolean> {
    const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
    return phoneRegex.test(phone);
  }

  async validatePasswordStrength(password: string): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // ==================== Assertions ====================

  async assertProfilePageLoaded(): Promise<void> {
    await this.assertElementVisible(this.profileForm);
    await this.assertElementVisible(this.avatarSection);
    await this.assertElementVisible(this.passwordSection);
    await this.assertElementVisible(this.preferencesSection);
  }

  async assertProfileDataSaved(expectedData: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    bio?: string;
  }): Promise<void> {
    const currentData = await this.getProfileData();
    
    if (expectedData.firstName) {
      expect(currentData.firstName).toBe(expectedData.firstName);
    }
    if (expectedData.lastName) {
      expect(currentData.lastName).toBe(expectedData.lastName);
    }
    if (expectedData.email) {
      expect(currentData.email).toBe(expectedData.email);
    }
    if (expectedData.phone) {
      expect(currentData.phone).toBe(expectedData.phone);
    }
    if (expectedData.bio) {
      expect(currentData.bio).toBe(expectedData.bio);
    }
  }

  async assertTwoFactorEnabled(): Promise<void> {
    await expect(this.twoFactorToggle).toBeChecked();
  }

  async assertTwoFactorDisabled(): Promise<void> {
    await expect(this.twoFactorToggle).not.toBeChecked();
  }

  // ==================== Error Handling ====================

  async handleProfileError(): Promise<void> {
    const errorElement = this.page.getByTestId('profile-error');
    if (await errorElement.isVisible()) {
      const errorMessage = await this.getElementText(errorElement);
      console.error(`Profile error: ${errorMessage}`);
      await this.takeScreenshot('profile-error');
    }
  }

  // ==================== Accessibility Testing ====================

  async assertProfileAccessible(): Promise<void> {
    // Check form labels
    const formLabels = this.page.locator('label');
    const labelCount = await formLabels.count();
    expect(labelCount).toBeGreaterThan(0);

    // Check for proper form structure
    const formGroups = this.page.locator('fieldset, .form-group');
    const groupCount = await formGroups.count();
    expect(groupCount).toBeGreaterThan(0);

    // Check for proper focus management
    await this.firstNameInput.focus();
    await this.assertElementVisible(this.page.locator(':focus'));
  }

  // ==================== Performance Testing ====================

  async measureProfileLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.goto('/profile');
    await this.waitForLoadState('networkidle');
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureAvatarUploadTime(filePath: string): Promise<number> {
    const startTime = Date.now();
    await this.uploadAvatar(filePath);
    const endTime = Date.now();
    return endTime - startTime;
  }
}

