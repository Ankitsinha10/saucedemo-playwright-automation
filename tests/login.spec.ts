import {test, expect} from '@playwright/test' ;
import { LoginPage } from '../pages/LoginPage';
import * as users from '../data/users.json'



const USERNAME = users.standardUser.username
const PASSWORD = "secret_sauce"

test.describe('Negative Scenarios - Invalid login', ()=> {

    //  Declaring loginPage here so it's available to all tests

    let loginPage : LoginPage

    // Runs before every test

    test.beforeEach(async({ page }) => {

        loginPage = new LoginPage(page);
        await loginPage.gotoLoginPage()
    })

    test('1. Error message should appear when fields are empty', async({page}) => {

        await loginPage.loginButtonClick()

        // Assert: Error is visible
        await expect(loginPage.errorMessage).toBeVisible()

        // Assert: User is still on login page (not logged in)
        await expect(page).toHaveURL(/saucedemo\.com\/?$/);
        await expect(page).not.toHaveURL(/inventory/);
       
        //Assert correct error message is shown

        await expect(loginPage.errorMessage).toContainText('Username is required')

    })

    test('2. Should show error when password is missing', async({page}) => {
        await loginPage.fillUsername(USERNAME)
        await loginPage.loginButtonClick()

         // Assert: Error is visible

        await expect(loginPage.errorMessage).toBeVisible()

        // Assert: User is still on login page (not logged in)

        await expect(page).toHaveURL(/saucedemo\.com\/?$/);
        await expect(page).not.toHaveURL(/inventory/)

        // Assert: Correct error message is shown

        await expect(loginPage.errorMessage).toContainText('Password is required')


    })

    test('3. Should show error when username is missing', async({page}) => {

        // Act: Try to login without username
        await loginPage.fillPassword(PASSWORD)
        await loginPage.loginButtonClick()

        // Assert: Error is visible and user not logged in
        await expect(loginPage.errorMessage).toBeVisible()
        await expect(page).toHaveURL(/saucedemo\.com\/?$/)
        await expect(page).not.toHaveURL(/inventory/)
        await expect(loginPage.errorMessage).toContainText('Username is required')

        
    } )

    test('4. Should show error message on trying to login with completely invalid credentials', async({page}) => {
        
        // Arrange: Fill both fields with invalid data
        await loginPage.fillUsername('wrong_user')
        await loginPage.fillPassword('wrong_password')

        //Click om the login Button
        await loginPage.loginButtonClick()

        // Assert: Error is visible and user not logged in

        await expect(loginPage.errorMessage).toBeVisible()
        await expect(page).toHaveURL(/saucedemo\.com\/?$/);
        await expect(page).not.toHaveURL(/inventory/)
        await expect(loginPage.errorMessage).toContainText('do not match')
    })

    test('5. Should show error message when password is wrong', async ({page}) => {

        // Arrange: Valid username, invalid password

        await loginPage.fillUsername(USERNAME)
        await loginPage.fillPassword('secret_sauce_11')

        //Click the login button
        await loginPage.loginButtonClick()

        //Assert : Error message is visible and user is not logged in
        await expect(loginPage.errorMessage).toBeVisible()
        await expect(page).toHaveURL(/saucedemo\.com\/?$/)
        await expect(page).not.toHaveURL(/inventory/)
        await expect(loginPage.errorMessage).toContainText('do not match')
    })

    test('6. Error message should be shown when the username is incorrect', async({page}) => {

        // Arrange: Invalid username, valid password

        await loginPage.fillUsername('wrong_user')
        await loginPage.fillPassword(PASSWORD)

        // Act: Try to login

        await loginPage.loginButtonClick()

        // Assert: Error is visible and user not logged in

        await expect(loginPage.errorMessage).toBeVisible()
        await expect(page).toHaveURL(/saucedemo\.com\/?$/)
        await expect(page).not.toHaveURL(/inventory/)
        await expect(loginPage.errorMessage).toContainText('do not match')
    })

})
