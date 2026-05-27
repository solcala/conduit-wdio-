import { After, Before, BeforeAll } from '@wdio/cucumber-framework'
import LoginPage from '../pages/LoginPage.js'
import RegisterPage from '../pages/RegisterPage.js'
import { registerTestUser } from '../utils/helpers.js'
import { world } from './world.js'

BeforeAll(async () => {
    world.credentials = await registerTestUser()
})

Before({ tags: '@login' }, async () => {
    await LoginPage.open()
})

Before({ tags: '@register' }, async () => {
    await RegisterPage.open()
})

After({ tags: '@register' }, async () => {
    await RegisterPage.ensureLoggedOut()
})
