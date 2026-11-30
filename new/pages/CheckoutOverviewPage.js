import{checkoutoOverviewLocators} from "../locator/checkoutOverviewLocators.js"

export class CheckoutOverviewPage
{
    constructor(page){
        this.page = page;
    }

    async getelements()
    {
        return {
            logo : this.page.locator(checkoutoOverviewLocators.logo),
            cancelbtn : this.page.locator(checkoutoOverviewLocators.cancelbtn),
            finishbtn : this.page.locator(checkoutoOverviewLocators.finishbtn)
        } 
    }

    async getproductdetails(){

        const allnames =await  this.page.locator(checkoutoOverviewLocators.productnames).allTextContents()
        const productid =await this.page.locator(checkoutoOverviewLocators.productid).allTextContents()
        const price = await this.page.locator(checkoutoOverviewLocators.price).allTextContents()

        const alllproducts =  allnames.map((_,i)=>({
            names: allnames[i]?.trim(),
            id: productid[i]?.trim(),
            price : price[i]?.trim()

        }))
        return alllproducts;

      
    }

    async clickoncancel()
    {
        await this.page.locator(checkoutoOverviewLocators.cancel).click()

    }

    async clickonfinishbtn()
    {
         await this.page.locator(checkoutoOverviewLocators.finishbtn).click()
    }
    async itemtotal()
    {
        const itemtotal =  await this.page.locator(checkoutoOverviewLocators.itemtotal).textContents()
        return parseFloat-(itemtotal.replace("itemtotal : $","").trim())
    }
    async gettax()
    {
        const tax = await this.page.locator(checkoutoOverviewLocators.tax).allTextContents()
        return tax?.replace("Tax: $","").trim()

    }
    async total()
    {
        const total = await this.page.locator(checkoutoOverviewLocators.price).allTextContents()
        return total?.replace("Total: $","").trim()
    }
    async clickonfinishbtn()
    {
        await this.page.locator(checkoutoOverviewLocators.finish).click();
    }

        
}