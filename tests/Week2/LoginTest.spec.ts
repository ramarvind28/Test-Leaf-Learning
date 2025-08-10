import test from "@playwright/test"
test('login', async ({page}) => {

    await page.goto("https://login.salesforce.com/?locale=in")
    await page.fill("#username","vidyar@testleaf.com")
    await page.fill("#password","Sales@123")
    await page.click("#Login")
    await page.waitForTimeout(5000)
    const PageTitle=await page.title()
    console.log (`Page title is ${PageTitle}`)
   

})