 import {test, expect} from '@playwright/test'
 import { LoginPage } from '../pages/LoginPage'
 import { InventoryPage } from '../pages/InventoryPage'
 import * as users from '../data/users.json'

 const USERNAME = users.standardUser.username
 const PASSWORD = 'secret_sauce'

 test('Flow 2: Cart Management and Logout', async({page}) => {
    const loginPage = new LoginPage(page)
    const inventoryPage = new InventoryPage(page)

    //Perform Login

    await loginPage.gotoLoginPage();
    await loginPage.login(USERNAME, PASSWORD) ;

    //Verify login is successful

    await expect(page).toHaveURL(/inventory/)

    //Add two products to cart

    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.addItemToCart('sauce-labs-bike-light');

    //ASSERT : Cart badge shows correct number of products

    await expect(inventoryPage.cartBadge).toHaveText('2');

    //Remove one of the added product from the cart
    await inventoryPage.removeItemFromCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Perform logout

    await inventoryPage.logout();

    //Verify Logout (back to login page)

    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
    await expect(page).not.toHaveURL(/inventory/)

    //Verify Session behaviour (attempt to go back to the login page)

    await page.goto('https://www.saucedemo.com/inventory.html')
    await expect(loginPage.errorMessage).toBeVisible()

 })
