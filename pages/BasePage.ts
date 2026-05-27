import { browser } from '@wdio/globals'

export const BASE_URL = 'https://conduit.bondaracademy.com'

/**
 * Base page object shared across all pages.
 */
export default class BasePage {
    /**
     * Opens a page relative to the Conduit base URL.
     * @param path route segment (e.g. `login`, `register`)
     */
    public open (path = '') {
        const url = path
            ? `${BASE_URL}/${path.replace(/^\//, '')}`
            : BASE_URL
        return browser.url(url)
    }
}
