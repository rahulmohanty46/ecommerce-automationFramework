import {tempcheckoutpage} from "../pages/tempcheckoutpage.js"
import { userDetails} from "../testData/specificData.js"
import { productLocators } from "../locator/productLocators.js";
import { test, expect } from "@playwright/test";
import {ProductPage} from "../pages/ProductPage.js"
import { CartPage} from "../pages/CartPage.js"
import { LoginPage} from "../pages/LoginPage.js"
import {BASE_URL,USER_NAME,PASSWORD} from "../utils/envConfig.js"

test.describe("validating product page", () => {
  let loginPage;
  let productPage;
  let checkoutPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    checkoutPage = new tempcheckoutpage(page)
    cartPage = new CartPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USER_NAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await productPage.addFirstproducttocart();
    await cartPage.clickOnShoppingBtn();
    await cartPage.clickOnCheckOut();
    


  });

test("validating checkout page elements",async({page})=> {
  

   await  expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
    const elements = await checkoutPage.getCheckoutElements();
    expect(elements.cancel).toBeVisible()
    expect(elements.continue).toBeVisible()
    expect(elements.applogo).toBeVisible()


 
  })

  test("validating cancel button functionality",async({page})=>
  
  {

    await checkoutPage.clickOnCancel()
     await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")


  })

  test("validating continue btn functonality",async({page})=>{

    await checkoutPage.clickOnContinue()
    await  expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")

 
  })
  test("validating error msg for no itemms added",async({page})=>{

    await checkoutPage.clickOnContinue()
    const error = await checkoutPage.errormsg()
     expect(error?.trim()).toBe("Error: First Name is required")



  })
 
  
})
 