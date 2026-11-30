import { tempcheckoutpage } from "../pages/tempcheckoutpage.js";
import { userDetails } from "../testData/specificData.js";
import { productLocators } from "../locator/productLocators.js";
import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage.js";
import { CartPage } from "../pages/CartPage.js";
import { LoginPage } from "../pages/LoginPage.js";
import { BASE_URL, USER_NAME, PASSWORD } from "../utils/envConfig.js";
import { CheckoutOverviewPage } from "../pages/CheckoutOverviewPage.js";

test.describe("validating checkoutoverview page", () => {
  let loginPage;
  let productPage;
  let checkoutPage;
  let cartPage;
  let checkoutOverviewPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    checkoutPage = new tempcheckoutpage(page);
    cartPage = new CartPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USER_NAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await productPage.addFirstproducttocart();
    await cartPage.clickOnShoppingBtn();
    await cartPage.clickOnCheckOut();
    
    
    expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
    await checkoutPage.fillCheckoutDetails(
      userDetails.fname,
      userDetails.lname,
      userDetails.pincode,
    );
    await checkoutPage.clickOnContinue();
  });

  test("validating cancel button", async ({ page }) => {
    await checkoutOverviewPage.clickoncancel();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("validating products overview in checkout page ", async ({ page }) => {
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );
    
    const elements = await checkoutOverviewPage.getelements();

    await expect(elements.logo).toBeVisible();
    await expect(elements.cancelbtn).toBeVisible();
    await expect(elements.finishbtn).toBeVisible();
  });

  test("validation for checkout completed", async ({ page }) => {
    await checkoutOverviewPage.clickonfinishbtn()
   await  expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
  });
  test("validating item total calculation",async({page})=>{

      const totalprice = await checkoutOverviewPage.getproductdetails()
      const calculatedTotal = totalprice.reduce((sum , {price})=> sum + parseFloat(price.replace("$","")),0);
     const uiTotal = await  checkoutOverviewPage.itemtotal(); 
     expect(uiTotal).toBe(calculatedTotal)
     

  })
});
