Feature: API Testing
  As a system administrator
  I want to test the application's API endpoints
  So that I can ensure proper functionality and security

  Background:
    Given I have valid API credentials
    And I am using the API base URL

  @smoke @api
  Scenario: API health check is successful
    When I send a GET request to "/api/health"
    Then I should receive a 200 status code
    And the response should contain "status": "healthy"
    And the response time should be less than 1000ms

  @api @users
  Scenario: Create a new user via API
    When I send a POST request to "/api/users" with:
      | username | email           | password | firstName | lastName |
      | testuser | test@email.com  | pass123  | Test      | User     |
    Then I should receive a 201 status code
    And the response should contain the user ID
    And the response should not contain the password
    And the user should be created in the database

  @api @users
  Scenario: Retrieve user by ID
    Given a user exists with ID "1"
    When I send a GET request to "/api/users/1"
    Then I should receive a 200 status code
    And the response should contain the user details
    And the response should not contain sensitive information

  @api @users
  Scenario: Update user information
    Given a user exists with ID "1"
    When I send a PUT request to "/api/users/1" with:
      | firstName | lastName | email           |
      | Updated   | Name     | updated@email.com |
    Then I should receive a 200 status code
    And the user information should be updated in the database

  @api @users
  Scenario: Delete user
    Given a user exists with ID "1"
    When I send a DELETE request to "/api/users/1"
    Then I should receive a 204 status code
    And the user should be deleted from the database

  @api @users @validation
  Scenario: Create user with invalid data
    When I send a POST request to "/api/users" with:
      | username | email        | password |
      |          | invalid-email |          |
    Then I should receive a 400 status code
    And the response should contain validation errors
    And the user should not be created in the database

  @api @auth
  Scenario: User authentication via API
    When I send a POST request to "/api/auth/login" with:
      | username | password |
      | testuser | pass123  |
    Then I should receive a 200 status code
    And the response should contain an access token
    And the response should contain a refresh token
    And the token should be valid

  @api @auth
  Scenario: User authentication with invalid credentials
    When I send a POST request to "/api/auth/login" with:
      | username | password |
      | testuser | wrongpass |
    Then I should receive a 401 status code
    And the response should contain an error message
    And no token should be provided

  @api @auth
  Scenario: Refresh access token
    Given I have a valid refresh token
    When I send a POST request to "/api/auth/refresh" with the refresh token
    Then I should receive a 200 status code
    And the response should contain a new access token
    And the new token should be different from the old one

  @api @auth
  Scenario: User logout
    Given I have a valid access token
    When I send a POST request to "/api/auth/logout"
    Then I should receive a 200 status code
    And the token should be invalidated
    And subsequent requests with the token should fail

  @api @products
  Scenario: Retrieve all products
    When I send a GET request to "/api/products"
    Then I should receive a 200 status code
    And the response should contain a list of products
    And each product should have required fields
    And the response should be paginated

  @api @products
  Scenario: Search products by category
    When I send a GET request to "/api/products?category=electronics"
    Then I should receive a 200 status code
    And all returned products should be in the electronics category
    And the response should contain pagination metadata

  @api @products
  Scenario: Create a new product
    When I send a POST request to "/api/products" with:
      | name        | price | description        | category  | sku     |
      | Test Product | 99.99 | Test description  | Electronics| TP-001  |
    Then I should receive a 201 status code
    And the product should be created in the database
    And the response should contain the product ID

  @api @orders
  Scenario: Create a new order
    When I send a POST request to "/api/orders" with:
      | userId | items                    | totalAmount |
      | 1      | [{"productId": 1, "quantity": 2}] | 199.98    |
    Then I should receive a 201 status code
    And the order should be created in the database
    And the response should contain the order ID

  @api @orders
  Scenario: Retrieve user orders
    Given a user has existing orders
    When I send a GET request to "/api/orders/user/1"
    Then I should receive a 200 status code
    And the response should contain the user's orders
    And each order should have order details

  @api @security
  Scenario: Access protected endpoint without authentication
    When I send a GET request to "/api/users" without authentication
    Then I should receive a 401 status code
    And the response should contain an authentication error

  @api @security
  Scenario: Access protected endpoint with invalid token
    When I send a GET request to "/api/users" with invalid token
    Then I should receive a 401 status code
    And the response should contain an authentication error

  @api @security
  Scenario: Access admin endpoint with user role
    Given I have a user token with limited permissions
    When I send a GET request to "/api/admin/users"
    Then I should receive a 403 status code
    And the response should contain a permission error

  @api @rate-limiting
  Scenario: API rate limiting is enforced
    When I send multiple requests rapidly to "/api/users"
    Then I should receive 429 status code after exceeding limit
    And the response should contain rate limit information
    And I should be able to make requests again after waiting

  @api @validation
  Scenario: Input validation for required fields
    When I send a POST request to "/api/users" with missing required fields
    Then I should receive a 400 status code
    And the response should contain validation errors for missing fields
    And the response should indicate which fields are required

  @api @validation
  Scenario: Input validation for data types
    When I send a POST request to "/api/users" with invalid data types
    Then I should receive a 400 status code
    And the response should contain validation errors for data types
    And the response should indicate expected data types

  @api @validation
  Scenario: Input validation for data format
    When I send a POST request to "/api/users" with invalid email format
    Then I should receive a 400 status code
    And the response should contain validation errors for email format
    And the response should indicate the expected format

  @api @pagination
  Scenario: API supports pagination
    When I send a GET request to "/api/users?page=1&limit=10"
    Then I should receive a 200 status code
    And the response should contain pagination metadata
    And the response should contain at most 10 users
    And the pagination metadata should include total count

  @api @pagination
  Scenario: API pagination with different page sizes
    When I send a GET request to "/api/users?page=2&limit=5"
    Then I should receive a 200 status code
    And the response should contain users from page 2
    And the response should contain at most 5 users
    And the pagination metadata should be correct

  @api @sorting
  Scenario: API supports sorting
    When I send a GET request to "/api/users?sort=name&order=asc"
    Then I should receive a 200 status code
    And the users should be sorted by name in ascending order
    When I send a GET request to "/api/users?sort=createdAt&order=desc"
    Then I should receive a 200 status code
    And the users should be sorted by creation date in descending order

  @api @filtering
  Scenario: API supports filtering
    When I send a GET request to "/api/users?status=active"
    Then I should receive a 200 status code
    And all returned users should have active status
    When I send a GET request to "/api/users?role=admin"
    Then I should receive a 200 status code
    And all returned users should have admin role

  @api @search
  Scenario: API supports search functionality
    When I send a GET request to "/api/users?search=john"
    Then I should receive a 200 status code
    And all returned users should contain "john" in their name or email
    And the search should be case-insensitive

  @api @error-handling
  Scenario: Handle resource not found
    When I send a GET request to "/api/users/999999"
    Then I should receive a 404 status code
    And the response should contain a "not found" error message

  @api @error-handling
  Scenario: Handle server error
    When I send a request that causes a server error
    Then I should receive a 500 status code
    And the response should contain a generic error message
    And sensitive information should not be exposed

  @api @error-handling
  Scenario: Handle malformed request
    When I send a malformed JSON request
    Then I should receive a 400 status code
    And the response should contain a parsing error message

  @api @performance
  Scenario: API response time is acceptable
    When I send a GET request to "/api/users"
    Then I should receive a response within 1000ms
    And the response should be properly formatted

  @api @performance
  Scenario: API handles concurrent requests
    When I send multiple concurrent requests to "/api/users"
    Then all requests should receive successful responses
    And the response times should be consistent
    And no data corruption should occur

  @api @caching
  Scenario: API supports caching for read operations
    When I send a GET request to "/api/products"
    Then I should receive a 200 status code
    And the response should include cache headers
    When I send the same request again
    Then I should receive a 304 status code if not modified

  @api @versioning
  Scenario: API supports versioning
    When I send a GET request to "/api/v1/users"
    Then I should receive a 200 status code
    And the response should use version 1 format
    When I send a GET request to "/api/v2/users"
    Then I should receive a 200 status code
    And the response should use version 2 format

  @api @documentation
  Scenario: API documentation is accessible
    When I send a GET request to "/api/docs"
    Then I should receive a 200 status code
    And the response should contain API documentation
    And the documentation should be in a standard format

  @api @monitoring
  Scenario: API provides monitoring endpoints
    When I send a GET request to "/api/health"
    Then I should receive a 200 status code
    And the response should contain system status
    When I send a GET request to "/api/metrics"
    Then I should receive a 200 status code
    And the response should contain performance metrics

  @api @webhooks
  Scenario: API supports webhook notifications
    When I create a new user via API
    Then a webhook notification should be sent
    And the webhook should contain user creation event
    And the webhook should be sent to registered endpoints

  @api @batch-operations
  Scenario: API supports batch operations
    When I send a POST request to "/api/users/batch" with multiple users
    Then I should receive a 200 status code
    And all users should be created successfully
    And the response should contain results for each user

  @api @bulk-operations
  Scenario: API supports bulk delete operations
    Given multiple users exist
    When I send a DELETE request to "/api/users/bulk" with user IDs
    Then I should receive a 200 status code
    And all specified users should be deleted
    And the response should contain deletion results

  @api @export
  Scenario: API supports data export
    When I send a GET request to "/api/users/export?format=csv"
    Then I should receive a 200 status code
    And the response should contain CSV data
    And the response should have appropriate content type
    When I send a GET request to "/api/users/export?format=json"
    Then I should receive a 200 status code
    And the response should contain JSON data

  @api @import
  Scenario: API supports data import
    When I send a POST request to "/api/users/import" with CSV data
    Then I should receive a 200 status code
    And the users should be imported successfully
    And the response should contain import results

  @api @audit
  Scenario: API operations are audited
    When I perform various API operations
    Then audit logs should be created
    And the logs should contain operation details
    And the logs should include user and timestamp information

  @api @backup
  Scenario: API supports data backup
    When I send a POST request to "/api/backup"
    Then I should receive a 200 status code
    And a backup should be created
    And the response should contain backup information

  @api @restore
  Scenario: API supports data restore
    Given a backup exists
    When I send a POST request to "/api/restore" with backup ID
    Then I should receive a 200 status code
    And the data should be restored successfully
    And the response should contain restore information

  @api @migration
  Scenario: API supports data migration
    When I send a POST request to "/api/migrate"
    Then I should receive a 200 status code
    And the data should be migrated successfully
    And the response should contain migration results

  @api @cleanup
  Scenario: API supports data cleanup
    When I send a POST request to "/api/cleanup"
    Then I should receive a 200 status code
    And old data should be cleaned up
    And the response should contain cleanup results
