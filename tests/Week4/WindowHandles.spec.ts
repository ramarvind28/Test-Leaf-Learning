import test, { chromium } from "@playwright/test"

test("Window Handling",async({context,page})=>{

await page.goto("https://www.flipkart.com/")

const data = page.locator("//input[@class='Pke_EE']")
await data.fill("phone")
await data.press('Enter')

await page.waitForTimeout(5000)

//create promise -> Event Listener
const createPromise =context.waitForEvent('page') 
//This is the key line for new window/tab handling.
//context.waitForEvent('page'): This method from the context fixture creates a Promise. 
// This Promise will resolve when a new page (tab or window) is opened within this browser context.
//The Promise is stored in createPromise. It starts "listening" for a new page event from this point onwards.

page.locator("//div[contains(text(),'Nothing Phone')]").first().click()

//resolve the promise
const childPage=await createPromise
//This line "resolves" the new tab. The test pauses here until the createPromise (which is listening for a new page event) resolves.
//Once a new page is detected and ready, the Promise resolves, and the newly opened Page object is assigned to the childPage variable. Now you have a reference to the new tab.

await page.waitForTimeout(5000)
console.log(await childPage.title()) //Retrieves the title of the childPage (the newly opened tab).Prints the title to the console.

await page.waitForTimeout(3000)

const price=await childPage.locator("//div[@class='Nx9bqj CxhGGd']").innerText()
//On the childPage (the product details tab), it locates an element with the class Nx9bqj CxhGGd (likely the price display)..innerText(): 
// Retrieves the visible text content of that price element. The price text is stored in the price variable.
console.log(price)

//where is focus -> child page
//close the child page
await childPage.close()


await page.locator("//input[@class='zDPmFV']").clear()
//After the child page is closed, the focus automatically returns to the parent page (page).
//This line locates a search input field on the parent page (likely the same one as before or a similar one that appears after search) and clears any text typed into it.

await page.waitForTimeout(3000)
})