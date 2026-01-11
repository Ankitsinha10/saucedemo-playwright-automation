import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { CartPage } from '../pages/CartPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import {InventoryPage} from '../pages/InventoryPage'
import * as users from '../data/users.json'

const USERNAME = users.standardUser.username
const PASSWORD = 'secret_sauce'

test.describe('Flow 1: Successful Purchase Journey', () => {
test('Complete purchase from login to order confirmation', async({page})=> {

    //Initialize all required page objects

    const loginPage = new LoginPage(page)
    const inventoryPage = new InventoryPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)

    //Perform login

    await loginPage.gotoLoginPage();
    await loginPage.login(USERNAME, PASSWORD)

    //Verify user has successfully logged in

    await expect(page).toHaveURL(/inventory/)

    //Add a product to the cart
    await inventoryPage.addItemToCart('sauce-labs-backpack');

    //Verify cart badge shows 1
    await expect(inventoryPage.cartBadge).toHaveText('1');

    //Navigate to the cart and proceed to checkout
    await inventoryPage.navigateToCart();
    //Verify user is on cart
    await expect(page).toHaveURL(/cart/);
    await cartPage.clickCheckoutButton();

    //Verify user navigated to the checkout page
    await expect(page).toHaveURL(/checkout-step-one/);

    //Enter checkout information and click on the continue button

    await checkoutPage.fillInformationAndContinue('Ankit', 'Sinha', '11101');

    //Finish checkout and validate the success message

    await checkoutPage.finishButtonClick()
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkoutPage.successMessage).toBeVisible();
    await expect(checkoutPage.successMessage).toContainText('Thank you for your order')
});

})