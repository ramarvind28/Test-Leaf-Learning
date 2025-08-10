import {test, expect} from "@playwright/test"
test ('Different Locators', async ({page}) => {
    page.goto("https://login.salesforce.com/")
    
    await page.getByLabel('Username').fill('dilip@testleaf.com')
    await page.getByLabel('Password').fill('Leaf@123')
    await page.getByRole('button',{name:'Log In'}).click()
    await page.waitForTimeout(4000)
    const Title= await page.title()
    const urls= page.url() 
    console.log ("The title of the page is : "+ Title)
    console.log ("The url of the page is : "+ urls)
    await page.locator('.slds-icon-waffle').click()
    await page.getByText('View All').click()
    //await page.waitForTimeout(4000)
    await page.getByPlaceholder('Search apps or items...').fill('Service')
    //await page.waitForTimeout(4000)
    await page.locator("(//mark[contains(text(),'Service')])[1]").click()
    await page.waitForTimeout(4000)
    await page.locator("[title='Accounts']").click()
    await page.getByRole('button',{name:'New'}).click()
    await page.locator("[name='Name']").fill("PlaywrightTest")
    await page.locator("//button[@name='SaveEdit']").click()
    await page.waitForTimeout(4000)
    const toastMessage = await page.innerText("//span[@class='toastMessage slds-text-heading--small forceActionsText']");

    expect.soft(toastMessage).toContain("created");
    console.log(toastMessage);
})