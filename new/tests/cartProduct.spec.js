import { productLocators } from "../locator/productLocators.js";
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { ProductPage } from "../pages/ProductPage.js";
import { BASE_URL, PASSWORD, USER_NAME } from "../utils/envConfig.js";
import {specificProduct} from "../testData/specificData.js"
import {cartLocators} from "../locator/cartLocators.js"
import {CartPage} from "../pages/CartPage.js"



test.describe("validating product page", () => 
    {
let loginPage;
let productPage;
let cartPage;

  test.beforeEach(async ({ page }) => 
    {
    loginPage = new LoginPage(page);
     productPage = new ProductPage(page);
     cartPage = new CartPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USER_NAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    });

    test("validating ui and cart elements",async({page})=>
    {   
        await productPage.addFirstproducttocart();
        await cartPage.clickOnCartLink();
        
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
        const ui = cartPage.getCartElements();
        await expect((await ui).continueShopping).toBeVisible();
        await expect((await ui).removebtn).toBeVisible();
        await expect((await ui).cartTitle).toBeVisible();
        await expect((await ui).checkOut).toBeVisible();

    });
    test("validating first product on the cart",async({page})=>
    {
        const product = await cartPage.getFirstProductDetails();
        await productPage.addFirstproducttocart();

        await productPage.clickOnCartLink();
        const cartProduct = await cartPage.getAllProductDetails();
        expect(product).toEqual(cartProduct[0]);
    })
    test("validating specific products from the cart",async({page})=>
    {
       
        const saman = await productPage.addspecificProductsToCart(specificProduct);
        await productPage.addspecificProductsToCart(specificProduct);

        await productPage.clickOnCartLink();

        const cartProduct = await cartPage.getAllProductDetails();
        expect(cartProduct).toEqual(saman);
    })

    test("validating for all products add to cart", async({page})=>
    {
       const  product = await cartPage.getAllProductDetails();
        await productPage.addAllProductsToCart();

        await cartPage.clickOnCartLink();
        const saman = cartPage.getAllProductDetails()
        expect(product).toEqual(saman)
    })

    test("validate remove button functionality",async({page})=>
    {
        await  productPage.addAllProductsToCart();
        await cartPage.clickOnCartLink();

       const  products = await cartPage.getAllProductDetails();
       expect(products).toBeGreaterThan(0);

       await cartPage.clickOnRemoveItem();
       const updatedproducts = await cartPage.getAllProductDetails();

       
       expect(updatedproducts.lentgh).toEqual(products-1)

    })
});