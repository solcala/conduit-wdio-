import { $, $$ } from '@wdio/globals'
import BasePage from './BasePage.js'

class RegisterPage extends BasePage {
    private get form () {
        return $('.auth-page form')
    }

    public get heading () {
        return $('.auth-page h1')
    }

    public get inputUsername () {
        return this.form.$('input[placeholder="Username"]')
    }

    public get inputEmail () {
        return this.form.$('input[placeholder="Email"]')
    }

    public get inputPassword () {
        return this.form.$('input[placeholder="Password"]')
    }

    public get btnSignUp () {
        return this.form.$('button[type="submit"]')
    }

    public get errorMessages () {
        return $$('.auth-page .error-messages li')
    }

    public get linkSignIn () {
        return $('.auth-page a*=Sign in')
    }

    public get linkNewArticle () {
        return $('a*=New Article')
    }

    public get linkSignInNav () {
        return $('a*=Sign in')
    }

    public async ensureLoggedOut () {
        const isLoggedIn = await this.linkNewArticle.isExisting()
            && await this.linkNewArticle.isDisplayed()
        if (isLoggedIn) {
            await this.logout()
        }
    }

    public async open () {
        await this.ensureLoggedOut()
        await super.open('register')
        await this.heading.waitForDisplayed()
    }

    public async register (username: string, email: string, password: string) {
        await this.inputUsername.setValue(username)
        await this.inputEmail.setValue(email)
        await this.inputPassword.setValue(password)
        await this.btnSignUp.click()
    }

    public async submitEmpty () {
        await this.inputUsername.clearValue()
        await this.inputEmail.clearValue()
        await this.inputPassword.clearValue()
        await this.btnSignUp.click()
    }

    public async waitForSuccessfulRegistration () {
        await this.linkNewArticle.waitForDisplayed()
    }

    public async logout () {
        await super.open('settings')
        const logoutButton = $('button*=logout')
        await logoutButton.waitForExist()
        await logoutButton.scrollIntoView()
        await logoutButton.waitForClickable()
        await logoutButton.click()
        await this.linkSignInNav.waitForDisplayed()
    }
}

export default new RegisterPage()
