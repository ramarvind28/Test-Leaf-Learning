/* Drop down 2 types 
selectOption()
Without select we can handle as a normal click() */

import test from "@playwright/test"
test('Drodown', async ({page}) => {

    await page.goto("https://leafground.com/select.xhtml")
    await page.selectOption(".ui-selectonemenu",{index:3})
    await page.waitForTimeout(5000)
    await page.selectOption(".ui-selectonemenu",{value:"Playwright"})
    await page.waitForTimeout(5000)
})

//Test.only will only execute only this method
test.only('Non Select tag',async ({page}) => {
    await page.goto("https://leafground.com/select.xhtml")
    await page.locator("[id='j_idt87:country_label']").click() //id can be invoked by # or by this method  i.e 
    await page.locator("[id='j_idt87:country_4']").click()
    await page.waitForTimeout(5000)
    const value= page.locator
})

