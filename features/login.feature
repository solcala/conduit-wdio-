@login
Feature: Conduit login
  As a Conduit user
  I want to sign in to my account
  So that I can access my personalized feed

  Background:
    Given I am on the login page

  Scenario: Submitting an empty login form shows validation errors
    When I submit the login form without entering credentials
    Then the email field should be marked invalid
    And the password field should be marked invalid
    And I should remain on the login page
    And no API error messages should be displayed

  Scenario: Invalid credentials show an error message
    When I log in with invalid credentials from test data
    Then I should see an error containing "email or password is invalid"
    And I should remain on the login page

  Scenario: Valid credentials log the user in successfully
    Given a registered test user exists
    When I log in with the registered user credentials
    Then I should see the authenticated home page
