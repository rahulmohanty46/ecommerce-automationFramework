import {productLocators} from "../locator/productLocators.js"
import {specificProduct} from "../testData/specificData.js"


export class ProductPage{

    constructor(page){
        this.page = page;
        
    }
    async logout()
    {
        await this.page.click(productLocators.settingbtn);
        await this.page.click(productLocators.logoutopt);
       

        
    }

    async about()
    {
        await this.page.click(productLocators.settingbtn);
        await this.page.click(productLocators.aboutopt);
       
    }
    async allProductsDisplayed()
    {
               const names =  await this.page.locator(productLocators.productName).allTextContents();
               const descriptions=  await this.page.locator(productLocators.productDescription).allTextContents();
               const prices =  await this.page.locator(productLocators.productPrice).allTextContents();
               const buttoncount = await this.page.locator(productLocators.addtocart).count();


               if(names.length ==0)
                throw new Error("no products found")

               if(names.length !==descriptions.length || names.length !== buttoncount || names.length !== prices.length)
                throw new Error(" mismatched between product details");
                
    }

    async addFirstproducttocart(){

        await this.page.locator(productLocators.addtocart).first().click();
    }
    async addAllProductsToCart()
    {
        const product = this.page.locator(productLocators.addtocart);
        const count =await product.count();

        for (let i=0 ; i<count ; i++)
        {
            await product.nth(i).click();
        }
      
    }
    async addspecificProductsToCart(testdata)
    {
        const allProductNames = await this.page.locator(productLocators.productName) ; 
        const count =  await allProductNames.count();
        const addbtns = await this.page.locator(productLocators.addtocart);

        for (let i=0;i<count; i++)
        {
            const name = await allProductNames.nth(i).textContent();
           if ( testdata.includes(name.trim()))
           {
            await addbtns.nth(i).click();
           }
        }
    }

    

    async filterbynameAtoZ(){
        await this.page.locator(productLocators.dropDown).selectOption("az");
    }
    async filterbynameZtoA(){
        await this.page.locator(productLocators.dropDown).selectOption("za");
    }
    async filterbynamelohi(){
        await this.page.locator(productLocators.dropDown).selectOption("lohi");
    }
    async filterbynamehilo(){
        await this.page.locator(productLocators.dropDown).selectOption("hilo");
    }
    async getProductNames(){
        return this.page.locator(productLocators.productName).allTextContents();
        
        
    }
    async getPrices(){

        const prices = await this.page.locator(productLocators.productPrice).allTextContents();
        return prices.map(price => parseFloat(price.replace('$','')) );
    }


   async producttocart(){

        await this.page.locator(productLocators.addtocart).click();
    }
}