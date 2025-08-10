import test from  "@playwright/test"

test.use({storageState:"TestData/StorageStateSFLogin.json"})
test("Use StorageState",async({page})=>{
    await page.goto("https://testleaf4-dev-ed.develop.lightning.force.com/lightning/setup/SetupOneHome/home")
    await page.locator('.slds-icon-waffle').click()
    await page.getByText('View All').click()
    //await page.waitForTimeout(4000)
    await page.getByPlaceholder('Search apps or items...').fill('Service')
    //await page.waitForTimeout(4000)
    await page.locator("(//mark[contains(text(),'Service')])[1]").click()
    await page.waitForTimeout(4000)
    await page.locator("[title='Accounts']").click()
    await page.getByRole('button',{name:'New'}).click()

})