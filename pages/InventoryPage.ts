import { type Locator, type Page } from "@playwright/test";

export class InventoryPage {

    //The Variable

    readonly page: Page;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly burgerMenu: Locator;
    readonly logoutLink: Locator;

    constructor(page:Page) {
        this.page = page ;
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]')
        this.cartLink = page.locator('[data-test="shopping-cart-link"]')
        this.burgerMenu = page.locator('#react-burger-menu-btn')
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    }

    //Adds a product based on its data-test ID

    async addItemToCart(itemNameId: string) {

        //Example itemNameId = 'sauce-labs-backpack'

        await this.page.locator(`[data-test="add-to-cart-${itemNameId}"]`).click()
    }

    //Remove item from the cart

    async removeItemFromCart(itemNameId: string) {
        await this.page.locator(`[data-test="remove-${itemNameId}"]`).click()
    }

    async navigateToCart() {
        await this.cartLink.click();
    }

    async logout() {
        await this.burgerMenu.click()
        await this.logoutLink.click()
    }
}