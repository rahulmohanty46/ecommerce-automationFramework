import { test , expect } from "@playwright/test"
import {page} from "@playwright/test"
import {BASE_URL,USER_NAME,PASSWORD} from "../utils/envConfig.js"
import {LoginPage} from "../pages/LoginPage.js"


test (" validating loginPage and URL with valid credentials ", async ({page}) =>{

    const loginPage = new LoginPage(page)

    await page.goto(BASE_URL);

    await loginPage.login(USER_NAME,PASSWORD)
    
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");


})
