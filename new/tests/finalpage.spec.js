import {urproduct} from "../locator/finalpageLocatos.js"
import {FinalPage} from "../pages/FinalPage.js"
import { CheckoutOverviewPage} from "../pages/CheckoutOverviewPage.js"
import { LoginPage } from "../pages/LoginPage.js";
import { ProductPage } from "../pages/ProductPage.js";
import { test, expect } from "@playwright/test";
import {tempcheckoutpage} from "../pages/tempcheckoutpage.js"
import {CartPage} from "../pages/CartPage.js"
import {USER_NAME,PASSWORD, BASE_URL} from "../utils/envConfig.js"
import {userDetails} from "../testData/specificData.js"

test.describe("all",()=>
{
    let finalPage ;
 let loginPage;
  let productPage;
  let checkoutPage;
  let cartPage;
  let checkoutOverviewPage;
    test.beforeEach(async({page})=>{
         
        loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    checkoutPage = new tempcheckoutpage(page);
    cartPage = new CartPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    finalPage = new FinalPage(page);


    await page.goto(BASE_URL);
    await loginPage.login(USER_NAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await productPage.addFirstproducttocart();
    await cartPage.clickOnShoppingBtn();
    await cartPage.clickOnCheckOut();
   await  expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
    await checkoutPage.fillCheckoutDetails(
      userDetails.fname,
      userDetails.lname,
      userDetails.pincode,
    );
    await checkoutPage.clickOnContinue();
    await checkoutOverviewPage.clickonfinishbtn();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
    })

    test("validation for the ui page and its elements",async({page})=>{
     await  expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
      const elements = await finalPage.getfinalPageElements()
      expect(elements.back).toBeVisible()
      expect(elements.msg).toBeVisible()
      expect(elements.logo).toBeVisible()
})

test("vaidating the success messege",async({page})=>
{
  const messege = await finalPage.getsuccessmessege()
   expect(messege).toBe("Thank you for your order!")
})

test("validating home btn",async({page})=>{

  await finalPage.backtoProducts()
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})
})