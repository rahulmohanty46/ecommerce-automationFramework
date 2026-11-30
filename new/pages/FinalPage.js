import {urproduct} from "../locator/finalpageLocatos.js"

export class FinalPage{

    constructor(page){
        this.page = page
    }
    async getfinalPageElements()
    {
        return{
            back :  await this.page.locator(urproduct.backtoProducts),
            msg : await this.page.locator(urproduct.successMsg),
            logo : await this.page.locator(urproduct.logo)
        }
    }
    async backtoProducts(){
        await this.page.locator(urproduct.backToBtn).click()

    }
    async getsuccessmessege()
    {
        const text =await this.page.locator(urproduct.successMsg).innerText()
        return text.trim();
    }
    
}