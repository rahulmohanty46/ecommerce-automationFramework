import{ checkoutLocators} from "../locator/checkoutLocators.js"

export class tempcheckoutpage
{
    constructor(page){
        this.page = page;
    }

    async getCheckoutElements()
    {
        return{
            fname : this.page.locator(checkoutLocators.fname),
            applogo : this.page.locator(checkoutLocators.applogo),
            lname : this.page.locator(checkoutLocators.lname),
            pc : this.page.locator(checkoutLocators.pc),
            cancel : this.page.locator(checkoutLocators.cancel),
            continue : this.page.locator(checkoutLocators.continue)

        }
    }
    async fillCheckoutDetails(firstname , lastname , postalcode ){

       await  this.page.fill(checkoutLocators.fname,firstname)
await this.page.fill(checkoutLocators.lname,lastname)
await this.page.fill(checkoutLocators.pc,postalcode)
    }
    async clickOnContinue()
    {
         await this.page.locator(checkoutLocators.continue).click();
    }
    async clickOnCancel()
    {
       await  this.page.locator(checkoutLocators.cancel).click();
    }

    async errormsg()
    {
        const message = await this.page.locator(checkoutLocators.errmsg).textContent();
    return message;
}
}