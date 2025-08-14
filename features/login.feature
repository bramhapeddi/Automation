Feature: User Authentication
  As a user
  I want to be able to log in to the application
  So that I can access my account and use the system

  Background:
    Given I am on the login page
    And the login form is visible

  @smoke @login
  Scenario: Successful login with valid credentials
    When I enter valid username "testuser"
    And I enter valid password "password123"
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message
    And I should see my username displayed

  @login @negative
  Scenario: Failed login with invalid credentials
    When I enter invalid username "invaliduser"
    And I enter invalid password "wrongpassword"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page
    And the error message should contain "Invalid credentials"

  @login @validation
  Scenario: Login validation with empty fields
    When I leave the username field empty
    And I leave the password field empty
    And I click the login button
    Then I should see validation errors
    And the username field should show "Username is required"
    And the password field should show "Password is required"

  @login @validation
  Scenario: Login validation with invalid email format
    When I enter invalid email "invalid-email"
    And I enter valid password "password123"
    And I click the login button
    Then I should see a validation error
    And the error message should contain "Invalid email format"

  @login @security
  Scenario: SQL injection attempt on login form
    When I enter SQL injection payload "' OR '1'='1"
    And I enter password "password123"
    And I click the login button
    Then the system should reject the input
    And I should see a security error message
    And no SQL error should be exposed

  @login @security
  Scenario: XSS attempt on login form
    When I enter XSS payload "<script>alert('XSS')</script>"
    And I enter password "password123"
    And I click the login button
    Then the system should sanitize the input
    And no script should be executed
    And I should see a validation error

  @login @accessibility
  Scenario: Login form accessibility
    When I navigate to the login page
    Then the login form should have proper labels
    And the login button should be keyboard accessible
    And the form should have proper ARIA attributes
    And the error messages should be announced to screen readers

  @login @performance
  Scenario: Login form performance
    When I load the login page
    Then the page should load within 3 seconds
    And the login form should be interactive within 1 second
    And the form submission should complete within 2 seconds

  @login @mobile
  Scenario: Login on mobile device
    Given I am using a mobile device
    When I navigate to the login page
    Then the login form should be properly sized
    And the input fields should be easy to tap
    And the keyboard should not cover the form
    And I should be able to login successfully

  @login @remember-me
  Scenario: Login with remember me option
    When I enter valid username "testuser"
    And I enter valid password "password123"
    And I check the "Remember me" checkbox
    And I click the login button
    Then I should be redirected to the dashboard
    And my session should be remembered
    And I should not need to login again when I return

  @login @forgot-password
  Scenario: Forgot password functionality
    When I click the "Forgot Password" link
    Then I should be redirected to the forgot password page
    And I should see a form to enter my email address
    When I enter my email address "test@example.com"
    And I click the "Reset Password" button
    Then I should see a confirmation message
    And a password reset email should be sent

  @login @social-login
  Scenario: Social login with Google
    When I click the "Login with Google" button
    Then I should be redirected to Google OAuth
    When I authenticate with Google
    Then I should be redirected back to the application
    And I should be logged in successfully
    And my Google account information should be linked

  @login @logout
  Scenario: User logout functionality
    Given I am logged in as "testuser"
    When I click the logout button
    Then I should be logged out successfully
    And I should be redirected to the login page
    And my session should be cleared
    And I should not be able to access protected pages

  @login @session-timeout
  Scenario: Session timeout handling
    Given I am logged in as "testuser"
    When my session expires
    And I try to access a protected page
    Then I should be redirected to the login page
    And I should see a session expired message
    And I should need to login again

  @login @concurrent-sessions
  Scenario: Multiple concurrent login attempts
    When I attempt to login from multiple browsers
    Then only one session should be active
    And other sessions should be invalidated
    And I should see a message about concurrent sessions

  @login @password-strength
  Scenario: Password strength validation
    When I enter a weak password "123"
    And I click the login button
    Then I should see a password strength error
    And the error should suggest a stronger password
    And the password requirements should be clearly stated

  @login @rate-limiting
  Scenario: Rate limiting on login attempts
    When I attempt to login with wrong credentials multiple times
    Then I should be temporarily blocked after 5 attempts
    And I should see a rate limiting message
    And I should need to wait before trying again

  @login @two-factor
  Scenario: Two-factor authentication
    Given I have two-factor authentication enabled
    When I enter valid username "testuser"
    And I enter valid password "password123"
    And I click the login button
    Then I should be prompted for a verification code
    When I enter the correct verification code
    Then I should be logged in successfully
    And I should be redirected to the dashboard

