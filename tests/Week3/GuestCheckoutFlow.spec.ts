import test,{expect} from "@playwright/test"
test("GuestCheckout", async ({page}) => {
    await page.goto("https://mlbqa.tickets.com/?agency=MLB_MPV&orgid=48617&pid=8130002")
    await page.getByRole('button', { name: 'dismiss cookie message' }).click();
    await expect(page.getByRole('button',{name: 'Done'})).toBeVisible()
    await page.getByRole('button',{name: 'Done'}).click()
    const toggleButton = page.locator('button[data-qa^="sgt-filter-btn-s"]').first(); 
    const currentDataQa = await toggleButton.getAttribute('data-qa');
    console.log(`Initial data-qa: ${currentDataQa}`);
    console.log(toggleButton)d

    if(currentDataQa==='sgt-filter-btn-section')
    {
        await toggleButton.click()
        
    }



})