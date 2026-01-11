import {type Page, type Locator} from '@playwright/test'

export class CartPage {

    // Variables

    readonly page: Page;
    readonly checkoutButton: Locator;
    readonly removeButton: Locator;

    constructor(page:Page) {
        this.page = page
        this.checkoutButton= page.locator('[data-test="checkout"]');
        this.removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]')
    }

    async clickCheckoutButton() {

        await this.checkoutButton.click()
    }

    async clickRemoveButton() {
        await this.removeButton.click()
    }
}