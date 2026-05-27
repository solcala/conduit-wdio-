import { Given, Then, When } from '@wdio/cucumber-framework'
import { expect } from '@wdio/globals'
import LoginPage from '../pages/LoginPage.js'
import users from '../test-data/users.json'
import { world } from '../support/world.js'

Given('I am on the login page', async () => {
    await expect(LoginPage.heading).toHaveText(/Sign in/)
})

Given('a registered test user exists', () => {
    expect(world.credentials.email).toBeTruthy()
    expect(world.credentials.password).toBeTruthy()
})

When('I submit the login form without entering credentials', async () => {
    await LoginPage.submitEmpty()
})

When('I log in with email {string} and password {string}', async (email: string, password: string) => {
    await LoginPage.login(email, password)
})

When('I log in with invalid credentials from test data', async () => {
    await LoginPage.login(users.invalidLogin.email, users.invalidLogin.password)
})

When('I log in with the registered user credentials', async () => {
    await LoginPage.login(world.credentials.email, world.credentials.password)
})

Then('the email field should be marked invalid', async () => {
    await expect(LoginPage.inputEmail).toHaveElementClass('ng-invalid', { containing: true })
})

Then('the password field should be marked invalid', async () => {
    await expect(LoginPage.inputPassword).toHaveElementClass('ng-invalid', { containing: true })
})
