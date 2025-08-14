import { Given, When, Then, Before, After } from '@cucumber/cucumber';

import { DashboardPage } from '../src/pages/dashboard/DashboardPage';
import { getBaseUrl } from '../src/config/environments';

let dashboardPage: DashboardPage;

Before(async function(this: any) {
  const { page } = this;
  dashboardPage = new DashboardPage(page);
});

After(async function(this: any) {
  // Cleanup after each scenario
  await this.page?.close();
});

// ==================== Given Steps ====================

Given('I am logged in and on the dashboard', async function() {
  await this.page.goto(`${getBaseUrl()}/dashboard`);
  await dashboardPage.assertDashboardLoaded();
});

Given('I am viewing the dashboard overview', async function() {
  await this.page.goto(`${getBaseUrl()}/dashboard`);
  await dashboardPage.assertDashboardLoaded();
});

Given('I have access to dashboard widgets', async function() {
  await dashboardPage.assertWidgetsVisible();
});

// Removed duplicate step definition - already defined in login.steps.ts

Given('I have personalized dashboard settings', async function() {
  // Mock personalized settings
  await dashboardPage.setPersonalizationSettings();
});

Given('I have historical data available', async function() {
  // Mock historical data
  await dashboardPage.loadHistoricalData();
});

Given('I have external system integration configured', async function() {
  // Mock external system integration
  await dashboardPage.configureExternalIntegration();
});

// ==================== When Steps ====================

When('I view the dashboard overview', async function() {
  await dashboardPage.navigateToOverview();
});

When('I interact with the {string} widget', async function(widgetName: string) {
  await dashboardPage.interactWithWidget(widgetName);
});

When('I navigate to the {string} section', async function(sectionName: string) {
  await dashboardPage.navigateToSection(sectionName);
});

When('I search for {string}', async function(searchTerm: string) {
  await dashboardPage.search(searchTerm);
});

When('I apply the {string} filter', async function(filterName: string) {
  await dashboardPage.applyFilterOnly(filterName);
});

When('I click on the {string} notification', async function(notificationType: string) {
  await dashboardPage.clickNotification(notificationType);
});

When('I refresh the dashboard data', async function() {
  await dashboardPage.refreshData();
});

When('I resize the browser window', async function() {
  await this.page.setViewportSize({ width: 1200, height: 800 });
});

When('I change the dashboard theme to {string}', async function(theme: string) {
  await dashboardPage.changeTheme(theme);
});

When('I export the dashboard data', async function() {
  await dashboardPage.exportData();
});

When('I share the dashboard with {string}', async function(recipient: string) {
  await dashboardPage.shareDashboard(recipient);
});

When('I set up an alert for {string}', async function(metric: string) {
  await dashboardPage.setupAlert(metric);
});

When('I interact with the chart', async function() {
  await dashboardPage.interactWithChart();
});

When('I wait for real-time updates', async function() {
  await dashboardPage.waitForRealTimeUpdates();
});

When('I switch to offline mode', async function() {
  await dashboardPage.switchToOfflineMode();
});

When('I access the help section', async function() {
  await dashboardPage.accessHelp();
});

When('I provide feedback', async function() {
  await dashboardPage.provideFeedback();
});

When('I start the new user tutorial', async function() {
  await dashboardPage.startTutorial();
});

When('I change the language to {string}', async function(language: string) {
  await dashboardPage.changeLanguage(language);
});

When('I create a custom widget', async function() {
  await dashboardPage.createCustomWidget();
});

When('I view historical data for {string}', async function(timeframe: string) {
  await dashboardPage.viewHistoricalData(timeframe);
});

When('I integrate with external system', async function() {
  await dashboardPage.integrateWithExternalSystem();
});

When('I perform a backup', async function() {
  await dashboardPage.performBackup();
});

When('I view analytics', async function() {
  await dashboardPage.viewAnalytics();
});

// ==================== Then Steps ====================

Then('I should see the dashboard overview', async function() {
  await dashboardPage.assertOverviewVisible();
});

Then('I should see all dashboard widgets', async function() {
  await dashboardPage.assertAllWidgetsVisible();
});

Then('I should be able to navigate between sections', async function() {
  await dashboardPage.assertNavigationWorks();
});

Then('I should see search results for {string}', async function() {
  await dashboardPage.assertSearchResults();
});

Then('I should see filtered results', async function() {
  await dashboardPage.assertFilteredResults();
});

Then('I should see the {string} notification', async function(notificationType: string) {
  await dashboardPage.assertNotificationVisible(notificationType);
});

Then('the dashboard data should be refreshed', async function() {
  await dashboardPage.assertDataRefreshed();
});

Then('the dashboard should be responsive', async function() {
  await dashboardPage.assertResponsiveDesign();
});

Then('the dashboard should perform well', async function() {
  await dashboardPage.assertGoodPerformance();
});

Then('the dashboard should be accessible', async function() {
  await dashboardPage.assertAccessibility();
});

Then('my personalized settings should be applied', async function() {
  await dashboardPage.assertPersonalizationApplied();
});

Then('the data should be exported successfully', async function() {
  await dashboardPage.assertDataExported();
});

Then('the dashboard should be shared successfully', async function() {
  await dashboardPage.assertDashboardShared();
});

Then('the alert should be configured', async function() {
  await dashboardPage.assertAlertConfigured();
});

Then('the chart should be interactive', async function() {
  await dashboardPage.assertChartInteractive();
});

Then('I should see real-time updates', async function() {
  await dashboardPage.assertRealTimeUpdates();
});

Then('the dashboard should support multiple users', async function() {
  await dashboardPage.assertMultiUserSupport();
});

Then('the dashboard should work in offline mode', async function() {
  await dashboardPage.assertOfflineModeWorks();
});

Then('security policies should be enforced', async function() {
  await dashboardPage.assertSecurityPolicies();
});

Then('the data should be accurate', async function() {
  await dashboardPage.assertDataAccuracy();
});

Then('I should have access to help', async function() {
  await dashboardPage.assertHelpAccessible();
});

Then('my feedback should be submitted', async function() {
  await dashboardPage.assertFeedbackSubmitted();
});

Then('the tutorial should be available', async function() {
  await dashboardPage.assertTutorialAvailable();
});

Then('the language should be changed to {string}', async function(language: string) {
  await dashboardPage.assertLanguageChanged(language);
});

Then('the theme should be changed to {string}', async function(theme: string) {
  await dashboardPage.assertThemeChanged(theme);
});

Then('the custom widget should be created', async function() {
  await dashboardPage.assertCustomWidgetCreated();
});

Then('I should see historical data', async function() {
  await dashboardPage.assertHistoricalDataVisible();
});

Then('the external system should be integrated', async function() {
  await dashboardPage.assertExternalSystemIntegrated();
});

Then('the backup should be completed', async function() {
  await dashboardPage.assertBackupCompleted();
});

Then('I should see analytics data', async function() {
  await dashboardPage.assertAnalyticsVisible();
});
