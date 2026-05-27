import { Then } from '@wdio/cucumber-framework'
import { browser, expect } from '@wdio/globals'
import LoginPage from '../pages/LoginPage.js'
import RegisterPage from '../pages/RegisterPage.js'

Then('I should remain on the login page', async () => {
    await expect(browser).toHaveUrl(/\/login/)
})

Then('I should remain on the register page', async () => {
    await expect(browser).toHaveUrl(/\/register/)
})

Then('no API error messages should be displayed', async () => {
    await expect(LoginPage.errorMessages).toBeElementsArrayOfSize(0)
})

Then('no register API error messages should be displayed', async () => {
    await expect(RegisterPage.errorMessages).toBeElementsArrayOfSize(0)
})

Then('I should see an error containing {string}', async (message: string) => {
    const errors = await LoginPage.errorMessages.length
        ? LoginPage.errorMessages
        : RegisterPage.errorMessages
    await expect(errors[0]).toBeDisplayed()
    await expect(errors[0]).toHaveText(new RegExp(message))
})

Then('I should see the authenticated home page', async () => {
    await RegisterPage.waitForSuccessfulRegistration()
    await expect(RegisterPage.linkNewArticle).toBeDisplayed()
    await expect(RegisterPage.linkSignInNav).not.toBeDisplayed()
    await expect(browser).not.toHaveUrl(/\/login/)
})

Then('I should see the register success page', async () => {
    await RegisterPage.waitForSuccessfulRegistration()
    await expect(RegisterPage.linkNewArticle).toBeDisplayed()
    await expect(RegisterPage.linkSignInNav).not.toBeDisplayed()
    await expect(browser).not.toHaveUrl(/\/register/)
})
