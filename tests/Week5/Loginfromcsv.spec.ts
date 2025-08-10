import test from '@playwright/test'
import { parse } from 'csv-parse/sync'
import fs from 'fs'
import path from 'path'



const value=parse(fs.readFileSync(path.join(__dirname,"../../TestData/LoginData.csv")),{
    columns:true, //TestId(tc001,tc002),UserName(),Password()
    skip_empty_lines:true
    
})


for(let datav of value){
test(`Login value with CSV ${datav.TestId}`,async({page})=>{
await page.goto("http://leaftaps.com/opentaps/control/main")
await page.fill("#username",datav.Username)
await page.fill("#password",datav.Password)
await page.click(".decorativeSubmit")


})
}
