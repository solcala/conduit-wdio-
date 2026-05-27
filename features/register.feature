@register
Feature: Conduit register
  As a new Conduit user
  I want to create an account
  So that I can sign in and use the application

  Background:
    Given I am on the register page

  Scenario: Registering with valid data signs the user in
    When I register with unique valid user data
    Then I should see the register success page

  Scenario: Submitting an empty register form shows validation errors
    When I submit the register form without entering credentials
    Then the username field should be marked invalid
    And the register email field should be marked invalid
    And the register password field should be marked invalid
    And I should remain on the register page
    And no register API error messages should be displayed

  Scenario: Duplicate registration shows an error
    When I register with unique valid user data
    And I log out from the application
    And I return to the register page
    And I register again with the same user data
    Then I should see an error containing "already been taken"
    And I should remain on the register page
