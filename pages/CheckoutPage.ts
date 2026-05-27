import BasePage from './BasePage.js'

/**
 * Page object for checkout flows in Conduit (Bondar Academy).
 *
 * Add route segments, element getters, and action methods here as checkout
 * scenarios are implemented against the application under test.
 */
class CheckoutPage extends BasePage {
    /**
     * Opens the checkout page and waits for the main content to be ready.
     * Update the path argument once the application exposes a checkout route.
     */
    public async open() {
        await super.open()
    }
}

export default new CheckoutPage()
