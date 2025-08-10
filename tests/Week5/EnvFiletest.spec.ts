import test from '@playwright/test'
import dotenv from 'dotenv'

//read multiple env file
//const fileRead=process.env.envFile ||'Prod' //If you give this you dont need to set environment in terminal using export envFile="Prod"
//const fileRead=process.env.envfile||'QA'    //If you give this you dont need to set environment in terminal using export envFile="QA"

const fileRead=process.env.envFile //If you give this you  need to set environment in terminal using export envFile="Prod" or envFile="QA".
                                    //You can verify which environment is set using echo $envFile  

//set path of env file
dotenv.config({path:`TestData/${fileRead}.env`})

test("Read From ENV file",async({page})=>{

    //process -> global object Node.js
    //env-> environment variables
    //LT_UserName -> retrieves the value of an env variable named LT_UserName
    console.log(process.env.LT_UserName)
let user=process.env.LT_Username as string
let pass=process.env.LT_Password as string
            await page.goto("http://leaftaps.com/opentaps/control/main")
await page.fill("#username",user)
await page.fill("#password",pass)
await page.click(".decorativeSubmit")
})

//set the envFile
//export envFile="QA" (Note:envFile is just the name given in Line 5)
//export envFile="Prod" (Note:envFile is just the name given in Line 5)  
//Verify the environment set using echo (echo $envFile )

//unset the envFile
//$env:envFile=""
//unset the envFile
//unset envFile (Note:envFile is just the name given in Line 5)