import RegisterPage from '../pages/RegisterPage.js'
import users from '../test-data/users.json'
import type { Credentials, GeneratedUser } from '../support/world.js'

export const TEST_PASSWORD = users.defaultPassword

export function generateUniqueUser(): GeneratedUser {
    const unique = Date.now()
    return {
        username: `wdio${unique}`,
        email: `wdio${unique}@test.com`,
        password: TEST_PASSWORD
    }
}

export async function registerTestUser(): Promise<Credentials> {
    if (process.env.LOGIN_EMAIL && process.env.LOGIN_PASSWORD) {
        return {
            email: process.env.LOGIN_EMAIL,
            password: process.env.LOGIN_PASSWORD
        }
    }

    const user = generateUniqueUser()
    await RegisterPage.open()
    await RegisterPage.register(user.username, user.email, user.password)
    await RegisterPage.waitForSuccessfulRegistration()
    await RegisterPage.logout()

    return { email: user.email, password: user.password }
}
