//Single iframe
import test from "@playwright/test"
test("Handle Frame with frame Object", async ({page}) => {
    await page.goto("https://www.leafground.com/frame.xhtml")
    // First locate the frame and then use actions against

    /*Note: You get the frame's URL and then use the locator. Note since URL is optional we give ? in line 12
    If you need to check the inner text (i.e when you click a button the text of button// changes ), 
    for that we need to use innertext()*/

    const firstFrame=page.frame({url:"https://www.leafground.com/default.xhtml"})
    await firstFrame?.locator("#Click").click()
    console.log(await firstFrame?.innerText("#Click"))

//await page.waitForTimeout(4000)


const nestedFrame=page.frame({name: "frame2"})

})