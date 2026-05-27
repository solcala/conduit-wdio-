import { $, $$ } from '@wdio/globals'
import BasePage from './BasePage.js'

class LoginPage extends BasePage {
    private get form () {
        return $('.auth-page form')
    }

    public get heading () {
        return $('.auth-page h1')
    }

    public get inputEmail () {
        return this.form.$('input[placeholder="Email"]')
    }

    public get inputPassword () {
        return this.form.$('input[placeholder="Password"]')
    }

    public get btnSignIn () {
        return this.form.$('button[type="submit"]')
    }

    public get errorMessages () {
        return $$('.auth-page .error-messages li')
    }

    public async open () {
        await super.open('login')
        await this.heading.waitForDisplayed()
    }

    public async login (email: string, password: string) {
        await this.inputEmail.setValue(email)
        await this.inputPassword.setValue(password)
        await this.btnSignIn.click()
    }

    public async submitEmpty () {
        await this.inputEmail.clearValue()
        await this.inputPassword.clearValue()
        await this.btnSignIn.click()
    }
}

export default new LoginPage()
