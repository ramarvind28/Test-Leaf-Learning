//Single iframe
import test from "@playwright/test"
test("Handle Frame with frame locator", async ({page}) => {
    await page.goto("https://www.leafground.com/frame.xhtml")
    // First locate the frame and then use actions against
    await page.frameLocator("(//iframe)[1]").locator("#Click").click()//Note: //iframe)[3] is xpath as first one did not have any id or name, #Click is also an id.
                                                                    //If you need to check the inner text (i.e when you click a button the text of button// changes ), 
                                                                    // for that we need to use innertext()
    await page.waitForTimeout(4000)

//2. Nested Frame
//locator FirstFrame.SecondFrame.locator.actions
    await page.frameLocator("(//iframe)[3]").frameLocator("#frame2").locator("#Click").click()   //Note: //iframe)[3] is xpath as first one did not have any id or name, 
                                                                                                 // #frame2 is frame locator Id for second frame and #Click is also an id.
                                                                                                 //If you need to check the inner text (i.e when you click a button the text of button
                                                                                                 // changes ), for that we need to use innertext()
    await page.waitForTimeout(4000)
})


