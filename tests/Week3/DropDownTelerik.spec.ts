/*https://www.telerik.com/contact
what can you help you with Chose index:5
Country to chose Canada (use value)
Product intrest -> UI for react (use label) */

import test from "@playwright/test"
test("DropDownTelerik", async ({page}) => {
    await page.goto("https://www.telerik.com/contact")
    //await page.locator("onetrust-reject-all-handler").click()
    await page.waitForTimeout(2000)
    await page.selectOption("#Dropdown-1",{index:5})
    await page.waitForTimeout(3000)
    await page.selectOption("#Dropdown-2",{label:"UI for React"})
    await page.waitForTimeout(3000)
    await page.selectOption("#Country-1",{value:"Canada"})
    await page.waitForTimeout(3000)

    
})