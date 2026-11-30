import { test , expect } from "@playwright/test"
import {page} from "@playwright/test"
import {USER_NAME,PASSWORD, BASE_URL} from "../utils/envConfig.js"
import {loginLocators} from "../locator/loginLocators.js"

export class LoginPage{
         
        constructor(page) {
            this.page = page;
        }
        async login(username , password ){
            await this.page.fill(loginLocators.username,username);
            await this.page.fill(loginLocators.password,password);
            await this.page.click(loginLocators.loginbtn);

        }


}
