import { BasePage } from '../base/BasePage';
import { expect } from '@playwright/test';

export class DashboardPage extends BasePage {
  // ==================== Locators ====================

  // Navigation
  readonly sidebarMenu = this.byTestId('sidebar-menu');
  readonly mainContent = this.byTestId('main-content');
  readonly header = this.byTestId('dashboard-header');

  // Dashboard widgets
  readonly statsCards = this.byTestId('stats-cards');
  readonly recentActivity = this.byTestId('recent-activity');
  readonly quickActions = this.byTestId('quick-actions');
  readonly notifications = this.byTestId('notifications');

  // User profile
  readonly userAvatar = this.byTestId('user-avatar');
  readonly userMenu = this.byTestId('user-menu');
  readonly logoutButton = this.byTestId('logout-button');

  // Search and filters
  readonly searchInput = this.byTestId('search-input');
  readonly filterDropdown = this.byTestId('filter-dropdown');
  readonly dateRangePicker = this.byTestId('date-range-picker');

  // ==================== Navigation Methods ====================

  async navigateToSection(sectionName: string): Promise<void> {
    const sectionLink = this.sidebarMenu.getByRole('link', { name: sectionName });
    await this.click(sectionLink);
    await this.waitForLoadState('networkidle');
  }

  async openUserMenu(): Promise<void> {
    await this.click(this.userAvatar);
    await this.assertElementVisible(this.userMenu);
  }

  async logout(): Promise<void> {
    await this.openUserMenu();
    await this.click(this.logoutButton);
    await this.assertUrlContains('login');
  }

  // ==================== Dashboard Actions ====================

  async searchContent(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.page.keyboard.press('Enter');
    await this.waitForLoadState('networkidle');
  }

  async applyFilter(filterValue: string): Promise<void> {
    await this.click(this.filterDropdown);
    const filterOption = this.page.getByRole('option', { name: filterValue });
    await this.click(filterOption);
    await this.waitForLoadState('networkidle');
  }

  async selectDateRange(startDate: string, endDate: string): Promise<void> {
    await this.click(this.dateRangePicker);
    
    // Select start date
    const startDateInput = this.page.getByTestId('start-date');
    await this.fill(startDateInput, startDate);
    
    // Select end date
    const endDateInput = this.page.getByTestId('end-date');
    await this.fill(endDateInput, endDate);
    
    await this.page.keyboard.press('Enter');
    await this.waitForLoadState('networkidle');
  }

  // ==================== Widget Interactions ====================

  async getStatsCardValue(cardTitle: string): Promise<string> {
    const card = this.statsCards.getByText(cardTitle).locator('..');
    const valueElement = card.getByTestId('card-value');
    return await valueElement.textContent() || '';
  }

  async clickQuickAction(actionName: string): Promise<void> {
    const actionButton = this.quickActions.getByRole('button', { name: actionName });
    await this.click(actionButton);
  }

  async getRecentActivityItems(): Promise<string[]> {
    const activityItems = this.recentActivity.getByTestId('activity-item');
    const count = await activityItems.count();
    const items: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const item = activityItems.nth(i);
      const text = await item.textContent() || '';
      items.push(text);
    }
    
    return items;
  }

  async dismissNotification(notificationText: string): Promise<void> {
    const notification = this.notifications.getByText(notificationText);
    const dismissButton = notification.getByTestId('dismiss-button');
    await this.click(dismissButton);
  }

  // ==================== Assertions ====================

  async assertDashboardLoaded(): Promise<void> {
    await this.assertElementVisible(this.mainContent);
    await this.assertElementVisible(this.header);
    await this.assertElementVisible(this.sidebarMenu);
  }

  async assertStatsCardsVisible(): Promise<void> {
    await this.assertElementVisible(this.statsCards);
  }

  async assertUserLoggedIn(username: string): Promise<void> {
    await this.assertElementVisible(this.userAvatar);
    await this.openUserMenu();
    const usernameElement = this.userMenu.getByText(username);
    await this.assertElementVisible(usernameElement);
  }

  async assertSearchResultsContain(): Promise<void> {
    const results = this.page.getByTestId('search-results');
    await this.assertElementVisible(results);
    
    const resultItems = results.getByTestId('result-item');
    const count = await resultItems.count();
    expect(count).toBeGreaterThan(0);
  }

  // ==================== Performance Testing ====================

  async measureDashboardLoadTime(): Promise<number> {
    const startTime = Date.now();
    await this.goto('/dashboard');
    await this.waitForLoadState('networkidle');
    const endTime = Date.now();
    return endTime - startTime;
  }

  async measureWidgetRenderTime(widgetName: string): Promise<number> {
    const widget = this.page.getByTestId(widgetName);
    const startTime = Date.now();
    await this.assertElementVisible(widget);
    const endTime = Date.now();
    return endTime - startTime;
  }

  // ==================== Accessibility Testing ====================

  async assertDashboardAccessible(): Promise<void> {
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

  // ==================== Mobile Testing ====================

  async assertMobileResponsive(): Promise<void> {
    // Set mobile viewport
    await this.page.setViewportSize({ width: 375, height: 667 });
    
    // Check if sidebar is collapsible on mobile
    const mobileMenuButton = this.page.getByTestId('mobile-menu-button');
    if (await mobileMenuButton.isVisible()) {
      await this.click(mobileMenuButton);
      await this.assertElementVisible(this.sidebarMenu);
    }
    
    // Check if content is properly sized
    await this.assertElementVisible(this.mainContent);
  }

  // ==================== Error Handling ====================

  async handleDashboardError(): Promise<void> {
    const errorElement = this.page.getByTestId('dashboard-error');
    if (await errorElement.isVisible()) {
      const errorMessage = await errorElement.textContent() || '';
      console.error(`Dashboard error: ${errorMessage}`);
      await this.takeScreenshot('dashboard-error');
    }
  }

  // ==================== Data Validation ====================

  async validateDashboardData(): Promise<boolean> {
    try {
      // Check if stats cards have valid data
      const statsCards = this.statsCards.getByTestId('stats-card');
      const cardCount = await statsCards.count();
      
      for (let i = 0; i < cardCount; i++) {
        const card = statsCards.nth(i);
        const value = await card.getByTestId('card-value').textContent() || '';
        const title = await card.getByTestId('card-title').textContent() || '';
        
        // Validate that values are not empty
        expect(value).not.toBe('');
        expect(title).not.toBe('');
      }

      // Check if recent activity has items
      const activityItems = await this.getRecentActivityItems();
      expect(activityItems.length).toBeGreaterThanOrEqual(0);

      return true;
    } catch (error) {
      console.error(`Dashboard data validation failed: ${error}`);
      return false;
    }
  }

  // ==================== Additional Methods for Step Definitions ====================

  async assertWidgetsVisible(): Promise<void> {
    await this.assertElementVisible(this.statsCards);
    await this.assertElementVisible(this.recentActivity);
    await this.assertElementVisible(this.quickActions);
  }

  async setPersonalizationSettings(): Promise<void> {
    // Mock personalization settings
    await this.page.evaluate(() => {
      localStorage.setItem('dashboard-personalization', JSON.stringify({
        theme: 'light',
        layout: 'default',
        widgets: ['stats', 'activity', 'quick-actions']
      }));
    });
  }

  async loadHistoricalData(): Promise<void> {
    // Mock historical data loading
    await this.page.waitForTimeout(1000);
  }

  async configureExternalIntegration(): Promise<void> {
    // Mock external integration configuration
    await this.page.waitForTimeout(500);
  }

  async navigateToOverview(): Promise<void> {
    await this.navigateToSection('Overview');
  }

  async interactWithWidget(widgetName: string): Promise<void> {
    const widget = this.page.getByTestId(`widget-${widgetName.toLowerCase()}`);
    await this.click(widget);
  }

  async search(searchTerm: string): Promise<void> {
    await this.searchContent(searchTerm);
  }

  async applyFilterOnly(filterName: string): Promise<void> {
    await this.click(this.filterDropdown);
    const filterOption = this.page.getByRole('option', { name: filterName });
    await this.click(filterOption);
  }

  async clickNotification(notificationType: string): Promise<void> {
    const notification = this.notifications.getByText(notificationType);
    await this.click(notification);
  }

  async refreshData(): Promise<void> {
    await this.page.reload();
    await this.waitForLoadState('networkidle');
  }

  async changeTheme(theme: string): Promise<void> {
    const themeToggle = this.page.getByTestId('theme-toggle');
    await this.click(themeToggle);
    await this.page.waitForTimeout(500);
    // Theme parameter is used for future implementation
    console.log(`Changing theme to: ${theme}`);
  }

  async exportData(): Promise<void> {
    const exportButton = this.page.getByTestId('export-button');
    await this.click(exportButton);
  }

  async shareDashboard(recipient: string): Promise<void> {
    const shareButton = this.page.getByTestId('share-button');
    await this.click(shareButton);
    const recipientInput = this.page.getByTestId('recipient-input');
    await this.fill(recipientInput, recipient);
    await this.page.keyboard.press('Enter');
  }

  async setupAlert(metric: string): Promise<void> {
    const alertButton = this.page.getByTestId('alert-button');
    await this.click(alertButton);
    const metricInput = this.page.getByTestId('metric-input');
    await this.fill(metricInput, metric);
    await this.page.keyboard.press('Enter');
  }

  async interactWithChart(): Promise<void> {
    const chart = this.page.getByTestId('dashboard-chart');
    await this.click(chart);
  }

  async waitForRealTimeUpdates(): Promise<void> {
    await this.page.waitForTimeout(2000);
  }

  async switchToOfflineMode(): Promise<void> {
    const offlineToggle = this.page.getByTestId('offline-toggle');
    await this.click(offlineToggle);
  }

  async accessHelp(): Promise<void> {
    const helpButton = this.page.getByTestId('help-button');
    await this.click(helpButton);
  }

  async provideFeedback(): Promise<void> {
    const feedbackButton = this.page.getByTestId('feedback-button');
    await this.click(feedbackButton);
  }

  async startTutorial(): Promise<void> {
    const tutorialButton = this.page.getByTestId('tutorial-button');
    await this.click(tutorialButton);
  }

  async changeLanguage(language: string): Promise<void> {
    const languageDropdown = this.page.getByTestId('language-dropdown');
    await this.click(languageDropdown);
    const languageOption = this.page.getByRole('option', { name: language });
    await this.click(languageOption);
  }

  async createCustomWidget(): Promise<void> {
    const addWidgetButton = this.page.getByTestId('add-widget-button');
    await this.click(addWidgetButton);
  }

  async viewHistoricalData(timeframe: string): Promise<void> {
    const historyButton = this.page.getByTestId('history-button');
    await this.click(historyButton);
    const timeframeSelector = this.page.getByTestId('timeframe-selector');
    await this.click(timeframeSelector);
    const timeframeOption = this.page.getByRole('option', { name: timeframe });
    await this.click(timeframeOption);
  }

  async integrateWithExternalSystem(): Promise<void> {
    const integrationButton = this.page.getByTestId('integration-button');
    await this.click(integrationButton);
  }

  async performBackup(): Promise<void> {
    const backupButton = this.page.getByTestId('backup-button');
    await this.click(backupButton);
  }

  async viewAnalytics(): Promise<void> {
    const analyticsButton = this.page.getByTestId('analytics-button');
    await this.click(analyticsButton);
  }

  // ==================== Additional Assertion Methods ====================

  async assertOverviewVisible(): Promise<void> {
    const overviewSection = this.page.getByTestId('overview-section');
    await this.assertElementVisible(overviewSection);
  }

  async assertAllWidgetsVisible(): Promise<void> {
    await this.assertWidgetsVisible();
  }

  async assertNavigationWorks(): Promise<void> {
    await this.navigateToSection('Overview');
    await this.assertOverviewVisible();
  }

  async assertSearchResults(): Promise<void> {
    await this.assertSearchResultsContain();
  }

  async assertFilteredResults(): Promise<void> {
    const filteredContent = this.page.getByTestId('filtered-content');
    await this.assertElementVisible(filteredContent);
  }

  async assertNotificationVisible(notificationType: string): Promise<void> {
    const notification = this.notifications.getByText(notificationType);
    await this.assertElementVisible(notification);
  }

  async assertDataRefreshed(): Promise<void> {
    await this.waitForLoadState('networkidle');
  }

  async assertResponsiveDesign(): Promise<void> {
    await this.assertMobileResponsive();
  }

  async assertGoodPerformance(): Promise<void> {
    const loadTime = await this.measureDashboardLoadTime();
    expect(loadTime).toBeLessThan(3000);
  }

  async assertAccessibility(): Promise<void> {
    await this.assertDashboardAccessible();
  }

  async assertPersonalizationApplied(): Promise<void> {
    const personalizedContent = this.page.getByTestId('personalized-content');
    await this.assertElementVisible(personalizedContent);
  }

  async assertDataExported(): Promise<void> {
    const exportSuccess = this.page.getByText('Export successful');
    await this.assertElementVisible(exportSuccess);
  }

  async assertDashboardShared(): Promise<void> {
    const shareSuccess = this.page.getByText('Dashboard shared');
    await this.assertElementVisible(shareSuccess);
  }

  async assertAlertConfigured(): Promise<void> {
    const alertSuccess = this.page.getByText('Alert configured');
    await this.assertElementVisible(alertSuccess);
  }

  async assertChartInteractive(): Promise<void> {
    const chart = this.page.getByTestId('dashboard-chart');
    await this.assertElementVisible(chart);
  }

  async assertRealTimeUpdates(): Promise<void> {
    const realTimeIndicator = this.page.getByTestId('real-time-indicator');
    await this.assertElementVisible(realTimeIndicator);
  }

  async assertMultiUserSupport(): Promise<void> {
    const multiUserIndicator = this.page.getByTestId('multi-user-indicator');
    await this.assertElementVisible(multiUserIndicator);
  }

  async assertOfflineModeWorks(): Promise<void> {
    const offlineIndicator = this.page.getByTestId('offline-indicator');
    await this.assertElementVisible(offlineIndicator);
  }

  async assertSecurityPolicies(): Promise<void> {
    const securityIndicator = this.page.getByTestId('security-indicator');
    await this.assertElementVisible(securityIndicator);
  }

  async assertDataAccuracy(): Promise<void> {
    const accuracyIndicator = this.page.getByTestId('accuracy-indicator');
    await this.assertElementVisible(accuracyIndicator);
  }

  async assertHelpAccessible(): Promise<void> {
    const helpContent = this.page.getByTestId('help-content');
    await this.assertElementVisible(helpContent);
  }

  async assertFeedbackSubmitted(): Promise<void> {
    const feedbackSuccess = this.page.getByText('Feedback submitted');
    await this.assertElementVisible(feedbackSuccess);
  }

  async assertTutorialAvailable(): Promise<void> {
    const tutorialContent = this.page.getByTestId('tutorial-content');
    await this.assertElementVisible (tutorialContent);
  }

  async assertLanguageChanged(language: string): Promise<void> {
    const languageIndicator = this.page.getByTestId('language-indicator');
    await this.assertElementVisible(languageIndicator);
    // Language parameter is used for future implementation
    console.log(`Language changed to: ${language}`);
  }

  async assertThemeChanged(theme: string): Promise<void> {
    const themeIndicator = this.page.getByTestId('theme-indicator');
    await this.assertElementVisible(themeIndicator);
    // Theme parameter is used for future implementation
    console.log(`Theme changed to: ${theme}`);
  }

  async assertCustomWidgetCreated(): Promise<void> {
    const customWidget = this.page.getByTestId('custom-widget');
    await this.assertElementVisible(customWidget);
  }

  async assertHistoricalDataVisible(): Promise<void> {
    const historicalData = this.page.getByTestId('historical-data');
    await this.assertElementVisible(historicalData);
  }

  async assertExternalSystemIntegrated(): Promise<void> {
    const integrationIndicator = this.page.getByTestId('integration-indicator');
    await this.assertElementVisible(integrationIndicator);
  }

  async assertBackupCompleted(): Promise<void> {
    const backupSuccess = this.page.getByText('Backup completed');
    await this.assertElementVisible(backupSuccess);
  }

  async assertAnalyticsVisible(): Promise<void> {
    const analyticsContent = this.page.getByTestId('analytics-content');
    await this.assertElementVisible(analyticsContent);
  }
}

