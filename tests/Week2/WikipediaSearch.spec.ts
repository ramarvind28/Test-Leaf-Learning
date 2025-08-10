import test from "@playwright/test"
test('Wikipedia Search', async ({page}) => {
    await page.goto("https://www.wikipedia.org")
    await page.waitForTimeout(2000)
    await page.fill('#searchInput',"Java Script")
    await page.locator('button[type="submit"]').click()
    await page.waitForTimeout(5000)
})

