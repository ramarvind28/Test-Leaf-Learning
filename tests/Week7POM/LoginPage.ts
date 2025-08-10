//import { Page } from "playwright";: This line imports a special object called Page from the Playwright library.
//  The Page object is the most important part of Playwright; it's what gives you control over a browser tab. Without it, you can't click, type, or navigate.

import{Page} from "playwright";

//export class LoginPage{: This line defines a new "blueprint" or template called LoginPage. The export keyword makes this blueprint available to other files in your project, 
// so you can use it to create objects. This class is designed to hold all the actions and elements related to a login page.
export class LoginPage{


//page:Page: This declares a variable named page that will belong to any object created from the LoginPage blueprint.
//  We are specifying that this variable will hold a Page object from Playwright. This variable doesn't have a value yet; it's just a placeholder
 page:Page 

//constructor(page:Page){: This is a special function that runs automatically whenever you create a new LoginPage object. 
// Its job is to set up the object. It takes one input, a Page object, which is passed in when the object is created
constructor(page:Page){
    //this.page=page: This line takes the Page object that was passed into the constructor and assigns it to the page variable of the LoginPage object. 
    // The this.page refers to the empty variable we defined earlier. Now, this object has a working Page instance it can use to interact with the browser.
    this.page=page
}

//async loadUrl(){: This defines a method (a function inside a class) called loadUrl. 
// The async keyword means this method will perform an operation that might take some time to complete, like waiting for a web page to load.
async loadUrl(){
    //this.page: We are using the Page object we saved in the constructor.
    await this.page.goto("http://leaftaps.com/opentaps/control/main")
}


async userDetails(){
    await this.page.fill("#username","DemoSalesManager")
    await this.page.fill("#password","crmsfa")
}



async clickOnLogin(){
    await this.page.click(".decorativeSubmit")
}



}