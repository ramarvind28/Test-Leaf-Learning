import test from "@playwright/test"
test('MLB Login', async ({page}) => {

    await page.goto("https://mlbqa.tickets.com/?agency=UMGM_MYTIXX&orgid=48780#/auth/login")
    await page.fill("#username","qa38.renewal38@ticc.com")
    await page.fill("#password","Password3")
    await page.locator("[name='Login']").click();
    await page.waitForTimeout(10000);
    const PageTitle=await page.title()
    console.log (`The title is ${PageTitle}`)
    
})