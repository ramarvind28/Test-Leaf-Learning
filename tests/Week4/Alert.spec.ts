
/*You must register your dialog event listener before you perform the action that causes the dialog to appear.
 the page.on('dialog', ...) listener still needs to be registered before the action that triggers the dialog.
 thats the reason we give page.goto as a second thing after defining the alert
 Why this order is mandatory:
Browser events (like dialog) are emitted almost instantly when they occur.
If your page.on('dialog', ...) line hasn't been executed yet (meaning the listener isn't "listening"), the event will fire and be missed.
By placing page.on('dialog', ...) at the very beginning of your test, it's guaranteed to be active and listening before any subsequent await calls that might trigger a dialog. */

import test from "@playwright/test"
test("Auto Dismiss Alert", async ({page}) => {

    // 1. Set up the dialog event listener FIRST, before any action that might trigger a dialog
    page.on("dialog",async (dialog) => {
        console.log(`Dialog Type is ${dialog.type()}`)
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();  // For a simple 'alert', you can only accept it.
        console.log("Alert accepted.");
    })
    // 2. Now, navigate to the page and WAIT for it to load
    await page.goto("https://www.leafground.com/alert.xhtml")
    // 3. Locate and click the 'Show' button to trigger the alert
    // The listener is already active and waiting for the dialog event
    const showbutton= page.getByRole("button",{name: 'Show'}).first()
    await showbutton.click()
})