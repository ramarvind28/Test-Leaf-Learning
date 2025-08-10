import { LoginPage } from "./Inheritances"


class Login1 extends LoginPage{


    launch(){


    }
}


const l1=new Login1()
l1.enterPassword()
l1.clickonLogin()
l1.enterUserName()
l1.launch()