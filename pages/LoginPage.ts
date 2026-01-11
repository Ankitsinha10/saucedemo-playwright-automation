import {type Locator, type Page} from '@playwright/test' ;

export class LoginPage { 

    //The variables

    readonly page : Page ;
    readonly usernameInput : Locator ;
    readonly passwordInput : Locator ;
    readonly loginButton : Locator ;
    readonly errorMessage : Locator
    readonly logo : Locator ;
    
    constructor(page : Page) {
        this.page = page
        this.usernameInput = page.locator('[data-test="username"]')
        this.passwordInput = page.locator('[data-test="password"]')
        this.loginButton = page.locator('[data-test="login-button"]')
        this.errorMessage = page.locator('[data-test="error"]')
        this.logo = page.locator('.login_logo')
    }

    //Method 1 : Navigating to the SauceDemo website.

    async gotoLoginPage () {
        await this.page.goto('https://www.saucedemo.com/')
    }
     

    // Method 2 :- Complete login flow (for happy path)

    async login (username : string , password : string) {
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginButton.click()
    }

    // Individual actions (for negative testing)

    //Method 3 : Fill Username 
    

    async fillUsername (username : string) {
        await this.usernameInput.fill(username)
    }

    //Method 4 : Fill Password 

    async fillPassword (password: string) {
        await this.passwordInput.fill(password)
    }

    //Method 5 : Login Button Click

    async loginButtonClick () {
        await this.loginButton.click()
    }

}