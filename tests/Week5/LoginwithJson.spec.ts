import test from '@playwright/test'
//read from the json file
import data from '../../TestData/LoginValue.json'


for(let val of data){


    test(`Json Value  ${val.TestID}`,async({page})=>{
        console.log(val.username)
        await page.goto("http://leaftaps.com/opentaps/control/main")
await page.fill("#username",val.username)
await page.fill("#password",val.password)
await page.click(".decorativeSubmit")
    })


}