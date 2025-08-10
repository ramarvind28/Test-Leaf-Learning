import test from '@playwright/test'
import { parse } from 'csv-parse/sync'
import fs from 'fs'
import path from 'path'
import value2 from '../../TestData/SalesforceLoginValue.json' //Json file path name

//Parsing csv value and path
const value1=parse(fs.readFileSync(path.join(__dirname,"../../TestData/SalesforceLogin.csv")),{
    columns:true, //TestId(tc001,tc002),UserName(),Password()
    skip_empty_lines:true
    
})

//Test for fetching data from csv
for(let datacsv of value1){
test(`Login value with CSV ${datacsv.TestId}`,async({page})=>{
    await page.goto("https://login.salesforce.com/?locale=in")
    await page.fill("#username",datacsv.Username)
    await page.fill("#password",datacsv.Password)
    await page.getByRole("button",{name:"Log In"}).click()


})
}
//Test for fetching data from json
for(let datajson of value2){
test(`Json Value  ${datajson.TestID}`,async({page})=>{
    await page.goto("https://login.salesforce.com/?locale=in")
    await page.fill("#username",datajson.username)
    await page.fill("#password",datajson.password)
    await page.getByRole("button",{name:"Log In"}).click()
    })


}