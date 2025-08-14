Feature: Dashboard Functionality
  As a logged-in user
  I want to access and interact with the dashboard
  So that I can view important information and perform daily tasks

  Background:
    Given I am logged in as "testuser"
    And I am on the dashboard page

  @smoke @dashboard
  Scenario: User can view dashboard overview
    When I navigate to the dashboard
    Then I should see the dashboard overview
    And I should see my username displayed
    And I should see the current date and time
    And I should see navigation menu

  @dashboard @widgets
  Scenario: Dashboard widgets are functional
    When I view the dashboard widgets
    Then I should see the statistics widget
    And I should see the recent activity widget
    And I should see the quick actions widget
    And I should see the notifications widget

  @dashboard @navigation
  Scenario: User can navigate between dashboard sections
    When I click on the "Profile" navigation link
    Then I should be redirected to the profile page
    When I click on the "Settings" navigation link
    Then I should be redirected to the settings page
    When I click on the "Dashboard" navigation link
    Then I should be redirected back to the dashboard

  @dashboard @search
  Scenario: User can search for content
    When I enter "test" in the search field
    And I click the search button
    Then I should see search results
    And the results should contain "test"

  @dashboard @filters
  Scenario: User can apply dashboard filters
    When I select "Today" from the date filter
    Then I should see data for today only
    When I select "This Week" from the date filter
    Then I should see data for this week only
    When I select "This Month" from the date filter
    Then I should see data for this month only

  @dashboard @widgets @interaction
  Scenario: User can interact with dashboard widgets
    When I click on the statistics widget
    Then I should see detailed statistics
    When I click on the recent activity widget
    Then I should see detailed activity list
    When I click on the quick actions widget
    Then I should see available quick actions

  @dashboard @notifications
  Scenario: User can view and manage notifications
    When I click on the notifications icon
    Then I should see the notifications panel
    And I should see unread notifications
    When I click on a notification
    Then I should be redirected to the relevant page
    When I mark a notification as read
    Then the notification should be marked as read

  @dashboard @data @refresh
  Scenario: Dashboard data can be refreshed
    When I click the refresh button
    Then the dashboard data should be updated
    And I should see the last updated timestamp
    When I wait for auto-refresh
    Then the data should update automatically

  @dashboard @responsive
  Scenario: Dashboard is responsive on different screen sizes
    Given I am using a desktop device
    When I view the dashboard
    Then I should see all widgets in a grid layout
    Given I am using a tablet device
    When I view the dashboard
    Then I should see widgets in a responsive layout
    Given I am using a mobile device
    When I view the dashboard
    Then I should see widgets stacked vertically

  @dashboard @performance
  Scenario: Dashboard loads quickly and efficiently
    When I load the dashboard page
    Then the page should load within 3 seconds
    And the widgets should load within 5 seconds
    And the page should be interactive within 2 seconds

  @dashboard @accessibility
  Scenario: Dashboard is accessible to all users
    When I navigate to the dashboard
    Then all elements should have proper ARIA labels
    And the page should be keyboard navigable
    And color contrast should meet WCAG standards
    And screen readers should announce content properly

  @dashboard @personalization
  Scenario: User can personalize dashboard layout
    When I click on the customize button
    Then I should see widget customization options
    When I drag a widget to a new position
    Then the widget should be moved to the new position
    When I hide a widget
    Then the widget should be hidden from the dashboard
    When I show a hidden widget
    Then the widget should be visible again

  @dashboard @export
  Scenario: User can export dashboard data
    When I click on the export button
    Then I should see export options
    When I select "PDF" export format
    And I click export
    Then a PDF file should be downloaded
    When I select "Excel" export format
    And I click export
    Then an Excel file should be downloaded

  @dashboard @sharing
  Scenario: User can share dashboard information
    When I click on the share button
    Then I should see sharing options
    When I select "Email" sharing method
    And I enter an email address
    And I click share
    Then the dashboard should be shared via email

  @dashboard @alerts
  Scenario: User can view and manage alerts
    When I click on the alerts section
    Then I should see all active alerts
    When I acknowledge an alert
    Then the alert should be marked as acknowledged
    When I dismiss an alert
    Then the alert should be removed from the list

  @dashboard @charts
  Scenario: Dashboard charts are interactive
    When I hover over a chart element
    Then I should see tooltip with detailed information
    When I click on a chart element
    Then I should see detailed view of the data
    When I zoom in on a chart
    Then I should see more detailed data

  @dashboard @real-time
  Scenario: Dashboard shows real-time updates
    When I view the dashboard
    Then I should see real-time data indicators
    When new data becomes available
    Then the dashboard should update automatically
    And I should see a notification of the update

  @dashboard @multi-user
  Scenario: Dashboard supports multiple users
    Given I am logged in as "adminuser"
    When I view the dashboard
    Then I should see admin-specific widgets
    And I should see user management options
    Given I am logged in as "regularuser"
    When I view the dashboard
    Then I should see user-specific widgets
    And I should not see admin options

  @dashboard @offline
  Scenario: Dashboard works in offline mode
    When I disconnect from the internet
    And I refresh the dashboard
    Then I should see cached data
    And I should see an offline indicator
    When I reconnect to the internet
    Then the dashboard should sync with the server

  @dashboard @security
  Scenario: Dashboard enforces security policies
    When I try to access restricted data
    Then I should see an access denied message
    When I try to perform unauthorized actions
    Then I should see a permission error
    When my session expires
    Then I should be redirected to the login page

  @dashboard @data @validation
  Scenario: Dashboard data is accurate and validated
    When I view the dashboard data
    Then the data should be consistent with the database
    And the calculations should be accurate
    And the data should be up-to-date
    When I notice data inconsistencies
    Then I should report the issue

  @dashboard @help
  Scenario: User can access dashboard help
    When I click on the help button
    Then I should see the help documentation
    When I search for help topics
    Then I should see relevant help articles
    When I click on a help topic
    Then I should see detailed instructions

  @dashboard @feedback
  Scenario: User can provide dashboard feedback
    When I click on the feedback button
    Then I should see the feedback form
    When I fill out the feedback form
    And I submit the feedback
    Then I should see a confirmation message
    And the feedback should be sent to the system

  @dashboard @tutorial
  Scenario: New users can access dashboard tutorial
    Given I am a new user
    When I first access the dashboard
    Then I should see a welcome tutorial
    When I complete the tutorial
    Then I should be able to use the dashboard normally
    When I skip the tutorial
    Then I should still be able to access the dashboard

  @dashboard @language
  Scenario: Dashboard supports multiple languages
    When I change the language to "Spanish"
    Then the dashboard should display in Spanish
    When I change the language to "French"
    Then the dashboard should display in French
    When I change the language back to "English"
    Then the dashboard should display in English

  @dashboard @theme
  Scenario: User can change dashboard theme
    When I select "Dark" theme
    Then the dashboard should use dark colors
    When I select "Light" theme
    Then the dashboard should use light colors
    When I select "High Contrast" theme
    Then the dashboard should use high contrast colors

  @dashboard @widgets @custom
  Scenario: User can add custom widgets
    When I click on "Add Widget"
    Then I should see available widget options
    When I select a custom widget
    And I configure the widget settings
    And I add the widget to dashboard
    Then the custom widget should appear on the dashboard

  @dashboard @data @history
  Scenario: User can view historical data
    When I click on "View History"
    Then I should see historical data charts
    When I select a specific date range
    Then I should see data for that period
    When I compare different time periods
    Then I should see comparison charts

  @dashboard @integration
  Scenario: Dashboard integrates with external systems
    When I connect to an external data source
    Then I should see external data in widgets
    When I disconnect from external data source
    Then I should see cached data only
    When I reconnect to external data source
    Then I should see updated external data

  @dashboard @backup
  Scenario: User can backup dashboard configuration
    When I click on "Backup Configuration"
    Then my dashboard layout should be saved
    When I reset my dashboard
    Then the dashboard should return to default layout
    When I restore my backup
    Then my custom layout should be restored

  @dashboard @analytics
  Scenario: Dashboard provides usage analytics
    When I view dashboard analytics
    Then I should see my usage statistics
    When I view popular widgets
    Then I should see most used widgets
    When I view user activity
    Then I should see my activity timeline
