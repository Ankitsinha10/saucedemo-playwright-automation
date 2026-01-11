import {type Page, type Locator} from '@playwright/test'

export class CheckoutPage {

    //The variables

    readonly page : Page
    readonly firstName : Locator;
    readonly lastName: Locator
    readonly postalCode: Locator;
    readonly continueButton : Locator
    readonly cancelButton: Locator
    readonly finishButton: Locator
    readonly backHomeButton : Locator
    readonly successMessage : Locator

    constructor(page: Page) {
        this.page = page
        this.firstName = page.locator('[data-test="firstName"]')
        this.lastName = page.locator('[data-test="lastName"]')
        this.postalCode = page.locator('[data-test="postalCode"]')
        this.continueButton = page.locator('[data-test="continue"]')
        this.cancelButton = page.locator('[data-test="cancel"]')
        this.finishButton = page.locator('[data-test="finish"]')
        this.backHomeButton = page.locator('[data-test="back-to-products"]')
        this.successMessage = page.locator('[data-test="complete-header"]')
    }

    async fillInformationAndContinue(fName:string, lName:string, pCode:string){
        await this.firstName.fill(fName)
        await this.lastName.fill(lName)
        await this.postalCode.fill(pCode)
        await this.continueButton.click();
    }

    async finishButtonClick() {
        await this.finishButton.click()
    }

    async cancelCheckout() {
        await this.cancelButton.click()
    }
}