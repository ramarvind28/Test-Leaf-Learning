import test from "@playwright/test"
test('WindowHandles Leaf Ground',async ({context,page}) => {
await page.goto("https://leafground.com/window.xhtml") 

const createPromise = context.waitForEvent('page')
//This is the key line for new window/tab handling.
//context.waitForEvent('page'): This method from the context fixture creates a Promise. 
// This Promise will resolve when a new page (tab or window) is opened within this browser context.
//The Promise is stored in createPromise. It starts "listening" for a new page event from this point onwards.

page.locator("//span[text()='Open']").click()

const childPage=await createPromise
//This line "resolves" the new tab. The test pauses here until the createPromise (which is listening for a new page event) resolves.
//Once a new page is detected and ready, the Promise resolves, and the newly opened Page object is assigned to the childPage variable. Now you have a reference to the new tab.

await page.waitForTimeout(5000)
console.log(`The Title of the page is ${await childPage.title()}`)

await page.waitForTimeout(3000)
await childPage.close()
//Child page is closed

})