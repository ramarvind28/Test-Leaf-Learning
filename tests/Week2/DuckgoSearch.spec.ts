import test from "@playwright/test"
test('Duckgosearch', async ({page}) => {
    await page.goto("https://duckduckgo.com/")
    await page.waitForTimeout(5000)

    
})