import { WelcomePage } from "./WelcomePage";


export class HomePage extends WelcomePage{


    async clickOnLeads(){
        await this.page.click("//a[text()='Leads']")
    }


    async clickOnContacts(){
        await this.page.click("//a[text()='Contacts']")
    }




}