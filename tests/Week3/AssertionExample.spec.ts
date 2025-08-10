

import test,{expect} from "@playwright/test"
test("AutoRetryAssertion",async ({page}) => {
    await page.goto("https://leafground.com/input.xhtml")
    await expect(page.getByPlaceholder("Babu Manickam")).toBeDisabled()
    console.log("completed") //hard assertion. Assertion wait for 5 seconds but it will not print if the above statement fails. It keeps on trying again and again for 5 seconds

    
})


test.only ("SoftAssertion",async ({page}) => {
    await page.goto("https://leafground.com/input.xhtml")
    await expect.soft(page.getByPlaceholder("Babu Manickam")).toBeDisabled({timeout: 10000})
    console.log("completed") //soft assertion. Assertion wait here in above exampe for 10 seconds but it will print it even though the above statement fails. It keeps on trying again and again for 5 seconds


    
})