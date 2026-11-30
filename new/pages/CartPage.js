import {cartLocators} from "../locator/cartLocators.js"

export class CartPage
{

    constructor(page)
    {
        this.page = page;
        
    }

    async clickOnShoppingBtn()
    {
        await this.page.locator(cartLocators.shoppingbtn).click();
    }


    async getFirstProductDetails()
    {
        
        const names = await this.page.locator(cartLocators.productName).first().textContent();
        const description = await this.page.locator(cartLocators.productDescription).first().textContent();
        const price = await this.page.locator(cartLocators.productPrices).first().textContent();


        return {
            name : names?.trim(),
            description : description?.trim(),
            price : price?.trim(),

        };
    }

    async getAllProductDetails()
    {
        
        const name = await this.page.locator(cartLocators.productName).allTextContents();
        const description = await this.page.locator(cartLocators.productDescription).allTextContents();
        const price = await this.page.locator(cartLocators.productPrices).allTextContents();


    const allProducts = name.map((_,i)=>
   ( {
        name : name[i].trim(),
        description : description[i].trim(),
        price : price[i].trim(),

    }))

    return allProducts;
    }
    async getSpecificProductDetails(specificProduct)
    {
        
        const name = await this.page.locator(cartLocators.productName).allTextContents();
        const description = await this.page.locator(cartLocators.productDescription).allTextContents();
        const price = await this.page.locator(cartLocators.productPrices).allTextContents();

        const allProducts = name.map((_,i)=>
        ({
            name : name[i]?.trim(),
            description : description[i]?.trim(),
            price : price[i]?.trim(),
        })
)
        return allProducts.filter(p => specificProduct.includes(p.name));
        

    }

    async getCartElements()
    {
        return {
            continueShopping : this.page.locator(cartLocators.continueShopping),
            checkOut : this.page.locator(cartLocators.checkOut),
            cartTitle : this.page.locator(cartLocators.cartTitle),
            removebtn : this.page.locator(cartLocators.removebtn)
        }
    }
    async clickOnCartLink()
    {
        await this.page.locator(cartLocators.shoppingbtn).click();
    }
    async clickOnRemoveItem()
    {
        await this.page.locator(cartLocators.removebtn).click();
    }
    async clickOnContinueShopping()
    {
        await this.page.locator(cartLocators.continueShopping).click();
    }
    async clickOnCheckOut()
    {
        await this.page.locator(cartLocators.checkOut).click();
    }
    async getProductDetails()
    {
        const allnames = await this.page.locator(cartLocators.productName).allTextContents();
        const description = await this.page.locator(cartLocators.productDescription).allTextContents();
        const price = await this.page.locator(cartLocators.productPrices).allTextContents();

        return {
            name : allnames[i]?.trim(),
            description : description[i]?.trim(),
            price : price[i]?.trim()
        }
    }
    async clickOnCheckOut()
    {
        await this.page.locator(cartLocators.checkOut).click();
    }
}