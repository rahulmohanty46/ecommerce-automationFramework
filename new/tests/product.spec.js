import { productLocators } from "../locator/productLocators.js";
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { ProductPage } from "../pages/ProductPage.js";
import { BASE_URL, PASSWORD, USER_NAME } from "../utils/envConfig.js";
import {specificProduct} from "../testData/specificData.js"

test.describe("validating product page", () => {
  let loginPage;
  let productPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USER_NAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  /*test("validating logout page", async ({ page }) => {
    await productPage.logout();
    await expect(page.locator(productLocators.loginbtn)).toBeVisible();
  });

  test("validating aboout page  and navigating back ", async ({ page }) => {
    await productPage.about();
    await expect(page.locator(productLocators.title)).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("validating all products have beendisplayed", async ({ page }) => {
    await productPage.allProductsDisplayed();
    

  });
   test("all products tocart", async ({ page }) => {
    await productPage.addAllProductsToCart();
    

  });

  test("adding first product to the cart", async({page})=>
  {
    await productPage.addFirstproducttocart();

  });

  test.("adding specic products to cart",async({page})=>{
      await productPage.addspecificProductsToCart(specificProduct);

  });*/

  test("validating for sorting a to z",async({page})=>{

    await productPage.filterbynameAtoZ();
    const names = await  productPage.getProductNames();
    const sorted = [...names].sort();
    expect(sorted).toEqual(names);

});
  test("from z to a ",async({page})=>{

    await productPage.filterbynameZtoA();

  const name = await productPage.getProductNames();
  const sorted = [...name].sort().reverse();
  expect(name).toEqual(sorted);

});

test("validating items for low to high",async({page})=>
{ 
  await productPage.filterbynamelohi();

  const  price = await productPage.getPrices();
  const prices = [...price].sort((a,b)=> a - b );
  expect(price).toEqual(prices);

});

test("validating from high to low",async({page})=>{
    await productPage.filterbynamehilo();
  const prices = await productPage.getPrices();
  const sorted = [...prices].sort((a,b)=> b-a) ;
  expect(prices).toEqual(sorted);

})




});
