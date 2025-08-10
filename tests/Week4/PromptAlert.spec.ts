import test from "@playwright/test"
test("Auto Dismiss Alert", async ({page}) => {

    // 1. Set up the dialog event listener FIRST, before any action that might trigger a dialog
    page.on("dialog",async (dialog) => {
        console.log(`Dialog Type is ${dialog.type()}`)

        if(dialog.type()==='prompt')
        {
        const inputText = "Ram"; // The text you want to type into the prompt
        console.log(`Typing "${inputText}" into the prompt.`)
        await dialog.accept(inputText)
        //console.log(`Dialog message: ${dialog.message()}`);
       // await dialog.accept();  // For a simple 'alert', you can only accept it.
        //console.log("Alert accepted.");
    }
        else {
            // For other dialog types (alert, confirm), just accept without input
            await dialog.accept();
            console.log("Dialog accepted (non-prompt).");
        }
})
    // 2. Now, navigate to the page and WAIT for it to load
    await page.goto("https://www.leafground.com/alert.xhtml")
    // 3. Locate and click the 'Show' button to trigger the alert
    // The listener is already active and waiting for the dialog event
    //
    //const showbutton= page.getByRole("button",{name: 'j_idt88:j_idt104'})
    const showbutton=page.locator('//button[@id="j_idt88:j_idt104"]')
    await showbutton.click()
})