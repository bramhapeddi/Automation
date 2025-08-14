import { BasePage } from '@pages/base/BasePage';
import { expect } from '@playwright/test';

export class AdminPage extends BasePage {
  // ==================== Locators ====================

  // Admin navigation
  readonly adminSidebar = this.byTestId('admin-sidebar');
  readonly adminHeader = this.byTestId('admin-header');
  readonly adminContent = this.byTestId('admin-content');

  // Admin dashboard widgets
  readonly systemStats = this.byTestId('system-stats');
  readonly userStats = this.byTestId('user-stats');
  readonly activityLog = this.byTestId('activity-log');
  readonly systemAlerts = this.byTestId('system-alerts');

  // Quick actions
  readonly quickActions = this.byTestId('admin-quick-actions');
  readonly addUserButton = this.byTestId('add-user');
  readonly systemBackupButton = this.byTestId('system-backup');
  readonly clearCacheButton = this.byTestId('clear-cache');
  readonly maintenanceModeToggle = this.byTestId('maintenance-mode');

  // Search and filters
  readonly adminSearchInput = this.byTestId('admin-search');
  readonly dateFilter = this.byTestId('date-filter');
  readonly statusFilter = this.byTestId('status-filter');

  // ==================== Navigation Methods ====================

  async navigateToAdminSection(sectionName: string): Promise<void> {
    const sectionLink = this.adminSidebar.getByRole('link', { name: sectionName });
    await this.click(sectionLink);
    await this.waitForLoadState('networkidle');
  }

  async openAdminMenu(): Promise<void> {
    const menuButton = this.adminHeader.getByTestId('admin-menu-button');
    await this.click(menuButton);
  }

  // ==================== Dashboard Actions ====================

  async searchAdminContent(query: string): Promise<void> {
    await this.fill(this.adminSearchInput, query);
    await this.page.keyboard.press('Enter');
    await this.waitForNetworkIdle();
  }

  async applyAdminFilter(filterType: string, filterValue: string): Promise<void> {
    const filterElement = this.page.getByTestId(`${filterType}-filter`);
    await this.click(filterElement);
    const filterOption = this.page.getByRole('option', { name: filterValue });
    await this.click(filterOption);
    await this.waitForNetworkIdle();
  }

  // ==================== Quick Actions Methods ====================

  async addNewUser(): Promise<void> {
    await this.click(this.addUserButton);
    await this.assertUrlContains('add-user');
  }

  async createSystemBackup(): Promise<void> {
    await this.click(this.systemBackupButton);
    await this.assertToast('System backup initiated');
  }

  async clearSystemCache(): Promise<void> {
    await this.click(this.clearCacheButton);
    await this.assertToast('System cache cleared');
  }

  async toggleMaintenanceMode(): Promise<void> {
    const isEnabled = await this.maintenanceModeToggle.isChecked();
    await this.click(this.maintenanceModeToggle);
    
    if (isEnabled) {
      await this.assertToast('Maintenance mode disabled');
    } else {
      await this.assertToast('Maintenance mode enabled');
    }
  }

  // ==================== System Monitoring Methods ====================

  async getSystemStats(): Promise<{
    cpuUsage: string;
    memoryUsage: string;
    diskUsage: string;
    activeUsers: string;
  }> {
    const stats = this.systemStats.getByTestId('system-stat');
    const statCount = await stats.count();
    
    const systemStats = {
      cpuUsage: '',
      memoryUsage: '',
      diskUsage: '',
      activeUsers: ''
    };

    for (let i = 0; i < statCount; i++) {
      const stat = stats.nth(i);
      const label = await this.getElementText(stat.getByTestId('stat-label'));
      const value = await this.getElementText(stat.getByTestId('stat-value'));
      
      switch (label.toLowerCase()) {
        case 'cpu usage':
          systemStats.cpuUsage = value;
          break;
        case 'memory usage':
          systemStats.memoryUsage = value;
          break;
        case 'disk usage':
          systemStats.diskUsage = value;
          break;
        case 'active users':
          systemStats.activeUsers = value;
          break;
      }
    }

    return systemStats;
  }

  async getUserStats(): Promise<{
    totalUsers: string;
    activeUsers: string;
    newUsers: string;
    premiumUsers: string;
  }> {
    const stats = this.userStats.getByTestId('user-stat');
    const statCount = await stats.count();
    
    const userStats = {
      totalUsers: '',
      activeUsers: '',
      newUsers: '',
      premiumUsers: ''
    };

    for (let i = 0; i < statCount; i++) {
      const stat = stats.nth(i);
      const label = await this.getElementText(stat.getByTestId('stat-label'));
      const value = await this.getElementText(stat.getByTestId('stat-value'));
      
      switch (label.toLowerCase()) {
        case 'total users':
          userStats.totalUsers = value;
          break;
        case 'active users':
          userStats.activeUsers = value;
          break;
        case 'new users':
          userStats.newUsers = value;
          break;
        case 'premium users':
          userStats.premiumUsers = value;
          break;
      }
    }

    return userStats;
  }

  async getActivityLogEntries(): Promise<Array<{
    timestamp: string;
    action: string;
    user: string;
    details: string;
  }>> {
    const logEntries = this.activityLog.getByTestId('activity-entry');
    const entryCount = await logEntries.count();
    const entries = [];

    for (let i = 0; i < entryCount; i++) {
      const entry = logEntries.nth(i);
      const timestamp = await this.getElementText(entry.getByTestId('entry-timestamp'));
      const action = await this.getElementText(entry.getByTestId('entry-action'));
      const user = await this.getElementText(entry.getByTestId('entry-user'));
      const details = await this.getElementText(entry.getByTestId('entry-details'));

      entries.push({
        timestamp,
        action,
        user,
        details
      });
    }

    return entries;
  }

  async getSystemAlerts(): Promise<Array<{
    severity: string;
    message: string;
    timestamp: string;
  }>> {
    const alerts = this.systemAlerts.getByTestId('system-alert');
    const alertCount = await alerts.count();
    const systemAlerts = [];

    for (let i = 0; i < alertCount; i++) {
      const alert = alerts.nth(i);
      const severity = await this.getElementText(alert.getByTestId('alert-severity'));
      const message = await this.getElementText(alert.getByTestId('alert-message'));
      const timestamp = await this.getElementText(alert.getByTestId('alert-timestamp'));

      systemAlerts.push({
        severity,
        message,
        timestamp
      });
    }

    return systemAlerts;
  }

  // ==================== System Management Methods ====================

  async restartSystem(): Promise<void> {
    const restartButton = this.page.getByTestId('restart-system');
    await this.click(restartButton);
    
    // Confirm restart
    const confirmButton = this.page.getByRole('button', { name: /confirm|yes/i });
    await this.click(confirmButton);
    
    await this.assertToast('System restart initiated');
  }

  async updateSystemSettings(settings: {
    maintenanceMode?: boolean;
    debugMode?: boolean;
    logLevel?: string;
  }): Promise<void> {
    if (settings.maintenanceMode !== undefined) {
      const isEnabled = await this.maintenanceModeToggle.isChecked();
      if (settings.maintenanceMode !== isEnabled) {
        await this.click(this.maintenanceModeToggle);
      }
    }

    if (settings.debugMode !== undefined) {
      const debugToggle = this.page.getByTestId('debug-mode-toggle');
      const isEnabled = await debugToggle.isChecked();
      if (settings.debugMode !== isEnabled) {
        await this.click(debugToggle);
      }
    }

    if (settings.logLevel) {
      const logLevelSelect = this.page.getByTestId('log-level-select');
      await this.selectOption(logLevelSelect, settings.logLevel);
    }
  }

  async exportSystemLogs(): Promise<string> {
    const exportButton = this.page.getByTestId('export-logs');
    await this.click(exportButton);
    
    const downloadPromise = this.page.waitForEvent('download');
    const download = await downloadPromise;
    
    return download.suggestedFilename();
  }

  // ==================== User Management Methods ====================

  async searchUsers(searchTerm: string): Promise<void> {
    const searchInput = this.page.getByTestId('user-search');
    await this.fill(searchInput, searchTerm);
    await this.page.keyboard.press('Enter');
    await this.waitForNetworkIdle();
  }

  async getUserList(): Promise<Array<{
    id: string;
    username: string;
    email: string;
    role: string;
    status: string;
  }>> {
    const userRows = this.page.getByTestId('user-row');
    const rowCount = await userRows.count();
    const users = [];

    for (let i = 0; i < rowCount; i++) {
      const row = userRows.nth(i);
      const id = await this.getElementText(row.getByTestId('user-id'));
      const username = await this.getElementText(row.getByTestId('user-username'));
      const email = await this.getElementText(row.getByTestId('user-email'));
      const role = await this.getElementText(row.getByTestId('user-role'));
      const status = await this.getElementText(row.getByTestId('user-status'));

      users.push({
        id,
        username,
        email,
        role,
        status
      });
    }

    return users;
  }

  async editUser(userId: string): Promise<void> {
    const editButton = this.page.getByTestId(`edit-user-${userId}`);
    await this.click(editButton);
    await this.assertUrlContains(`edit-user.*${userId}`);
  }

  async deleteUser(userId: string): Promise<void> {
    const deleteButton = this.page.getByTestId(`delete-user-${userId}`);
    await this.click(deleteButton);
    
    // Confirm deletion
    const confirmButton = this.page.getByRole('button', { name: /confirm|yes/i });
    await this.click(confirmButton);
    
    await this.assertToast('User deleted successfully');
  }

  // ==================== Assertions ====================

  async assertAdminPageLoaded(): Promise<void> {
    await this.assertElementVisible(this.adminSidebar);
    await this.assertElementVisible(this.adminHeader);
    await this.assertElementVisible(this.adminContent);
  }

  async assertSystemStatsVisible(): Promise<void> {
    await this.assertElementVisible(this.systemStats);
  }

  async assertUserStatsVisible(): Promise<void> {
    await this.assertElementVisible(this.userStats);
  }

  async assertActivityLogVisible(): Promise<void> {
    await this.assertElementVisible(this.activityLog);
  }

  async assertSystemAlertsVisible(): Promise<void> {
    await this.assertElementVisible(this.systemAlerts);
  }

  async assertMaintenanceModeEnabled(): Promise<void> {
    await expect(this.maintenanceModeToggle).toBeChecked();
  }

  async assertMaintenanceModeDisabled(): Promise<void> {
    await expect(this.maintenanceModeToggle).not.toBeChecked();
  }

  // ==================== Performance Testing ====================

  async measureAdminPageLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.goto('/admin');
    await this.waitForLoadState('networkidle');
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureSystemStatsLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.assertElementVisible(this.systemStats);
    const endTime = Date.now();
    return endTime - startTime;
  }

  // ==================== Error Handling ====================

  async handleAdminError(): Promise<void> {
    const errorElement = this.page.getByTestId('admin-error');
    if (await errorElement.isVisible()) {
      const errorMessage = await this.getElementText(errorElement);
      console.error(`Admin error: ${errorMessage}`);
      await this.takeScreenshot('admin-error');
    }
  }

  // ==================== Security Testing ====================

  async assertAdminAccessRestricted(): Promise<void> {
    // Test that non-admin users cannot access admin page
    await this.goto('/admin');
    
    // Should be redirected to login or access denied page
    const currentUrl = this.page.url();
    expect(currentUrl).toMatch(/.*login.*|.*access-denied.*|.*403.*/);
  }

  // ==================== Accessibility Testing ====================

  async assertAdminAccessible(): Promise<void> {
    // Check for proper heading structure
    const headings = this.page.locator('h1, h2, h3, h4, h5, h6');
    const headingCount = await headings.count();
    expect(headingCount).toBeGreaterThan(0);

    // Check for proper ARIA labels
    const elementsWithAria = this.page.locator('[aria-label], [aria-labelledby]');
    const ariaCount = await elementsWithAria.count();
    expect(ariaCount).toBeGreaterThan(0);

    // Check for keyboard navigation
    await this.page.keyboard.press('Tab');
    const focusedElement = this.page.locator(':focus');
    await this.assertElementVisible(focusedElement);
  }
}

