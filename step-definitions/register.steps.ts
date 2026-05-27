import { Given, Then, When } from '@wdio/cucumber-framework'
import { expect } from '@wdio/globals'
import RegisterPage from '../pages/RegisterPage.js'
import { generateUniqueUser } from '../utils/helpers.js'
import { world } from '../support/world.js'

Given('I am on the register page', async () => {
    await expect(RegisterPage.heading).toHaveText(/Sign up/)
})

When('I submit the register form without entering credentials', async () => {
    await RegisterPage.submitEmpty()
})

When('I register with unique valid user data', async () => {
    world.generatedUser = generateUniqueUser()
    await RegisterPage.register(
        world.generatedUser.username,
        world.generatedUser.email,
        world.generatedUser.password
    )
    await RegisterPage.waitForSuccessfulRegistration()
})

When('I log out from the application', async () => {
    await RegisterPage.logout()
})

When('I return to the register page', async () => {
    await RegisterPage.open()
})

When('I register again with the same user data', async () => {
    if (!world.generatedUser) {
        throw new Error('No generated user found in world context.')
    }
    await RegisterPage.register(
        world.generatedUser.username,
        world.generatedUser.email,
        world.generatedUser.password
    )
})

Then('the username field should be marked invalid', async () => {
    await expect(RegisterPage.inputUsername).toHaveElementClass('ng-invalid', { containing: true })
})

Then('the register email field should be marked invalid', async () => {
    await expect(RegisterPage.inputEmail).toHaveElementClass('ng-invalid', { containing: true })
})

Then('the register password field should be marked invalid', async () => {
    await expect(RegisterPage.inputPassword).toHaveElementClass('ng-invalid', { containing: true })
})
