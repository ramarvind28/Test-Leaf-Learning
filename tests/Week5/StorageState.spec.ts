import test from '@playwright/test'

test("Storage State",async({page})=>{
    
await page.goto("https://login.salesforce.com/?locale=in")
await page.fill("#username","dilip@testleaf.com")
await page.fill("#password","Leaf@123")
await page.getByRole("button",{name:"Log In"}).click()


await page.context().storageState({path:"TestData/StorageStateSFLogin.json"}) //To store the above info in secured json format with path

})