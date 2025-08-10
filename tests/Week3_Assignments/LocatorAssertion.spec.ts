import {test, expect} from "@playwright/test"
import { assert } from "console"
const firstName='Benedict'
const lastName='Cumberbatch'


test.only('Creating a Lead',async ({page}) => {
   await page.goto("https://login.salesforce.com/")
   await page.getByRole('textbox',{name: 'Username'}).fill('dilip@testleaf.com')
   await page.getByRole('textbox', { name: 'Password' }).fill('Leaf@123')
   await page.getByRole('button', { name: 'Log In' }).click()
   //await page.waitForTimeout(4000)
  
   await expect(page.getByRole('button', { name: 'App Launcher' })).toBeVisible();
   await page.getByRole('button', { name: 'App Launcher' }).click()
   await expect (page.getByRole('button', { name: 'View All Applications' })).toBeVisible();
   await page.getByRole('button', { name: 'View All Applications' }).click();
   const salesLocatorExact = page.getByRole('link', {name:'Sales', exact: true });
   await expect (salesLocatorExact).toBeVisible();
   salesLocatorExact.click();
   await page.waitForTimeout(5000)
  
   await expect(page.getByRole('link', { name: 'Leads' })).toBeVisible();
   await (page.getByRole('link', {name: 'Leads'} )).click();
   await expect(page.getByRole('button', { name: 'New' })).toBeVisible();
   await(page.getByRole('button', { name: 'New' })).click();
   
   const Salutation=page.getByRole('combobox', { name: 'Salutation' })
   await expect(Salutation).toBeVisible()
   Salutation.click()
   const mrOption = page.locator('[data-value="Mr."]');
   
   //await expect(mrOption).toBeVisible({ timeout: 5000 });
   await mrOption.click()
   await page.getByPlaceholder('Last Name').fill(lastName)
   await page.getByRole('textbox',{name: 'Company'}).fill("MLB")
   
   await expect(page.getByRole('button', { name: 'Save',exact: true })).toBeVisible();
   await(page.getByRole('button', { name: 'Save',exact: true })).click();
   await page.waitForTimeout(4000) 
   
   await expect(page.getByRole('link', { name: 'Leads' })).toBeVisible();
   await (page.getByRole('link', {name: 'Leads'} )).click();
   await page.waitForTimeout(4000) 
   
   //const verifyLead = page.getByRole('link', { name: 'Cumberbatch' })
   //expect(verifyLead).toHaveText("Cumberbatch")


  /* Assignment: 4. Edit Lead
Test Steps:
1. Login to https://login.salesforce.com
2. Click on the toggle menu button from the left corner
3. Click View All and click Individuals from App Launcher
4. Click on the Leads tab
5. Change the company name 
8. Save it */



    //await page.getByRole('button', { name: 'Show 4 more actions' }).click()
    //await expect(page.getByRole('menuitem', { name: 'Edit', exact: true })).toBeVisible()
    await page.click("(//button[@class='slds-button slds-button_icon-border slds-button_icon-x-small'])[1]");
    await page.click("//a[@title='Edit']");
    //await page.getByRole('menuitem', { name: 'Edit', exact: true }).click()
    await page.getByRole('textbox', { name: '*Company' }).click();
    await page.getByRole('textbox', { name: '*Company' }).fill('Tickets.com');
    await page.getByRole('button', { name: 'Save', exact: true }).click()

}) 

/* Assignment: 3. Create Individuals
Test Steps:
1. Login to https://login.salesforce.com
2. Click on the toggle menu button from the left corner
3. Click View All and click Individuals from App Launcher
4. Click on the Dropdown icon in the Individuals tab
5. Click on New Individual
6. Enter the Last Name
7. Click save and verify Individuals Name */

test("Login to Salesforce and create Individuals", async({page}) => {

    await page.goto("https://login.salesforce.com/")
   await page.getByRole('textbox',{name: 'Username'}).fill('dilip@testleaf.com')
   await page.getByRole('textbox', { name: 'Password' }).fill('Leaf@123')
   await page.getByRole('button', { name: 'Log In' }).click()

    await page.click("//button[@title='App Launcher']");
    await page.click("(//button[@class='slds-button'])[2]");

    await page.click("//p[text()='Individuals']");
    await page.click("(//a[@class='slds-button slds-button_reset'])[14]");
    
    await page.click("(//a[@role='menuitem'])[1]");

    await page.getByPlaceholder("Last Name").fill(lastName);
    await page.click("//button[@title='Save']");

    await page.waitForTimeout(2000);

    const verifyIndividual = await page.locator("//div[@class='slds-page-header__title slds-m-right--small slds-align-middle slds-line-clamp clip-text']").innerText();
    expect(verifyIndividual).toContain(lastName);
    console.log(`Individual ${verifyIndividual} is created`);

})

/* Assignment: 4. Edit Individuals
Test Steps:
1. Login to https://login.salesforce.com
2. Click on the toggle menu button from the left corner
3. Click View All and click Individuals from App Launcher
4. Click on the Individuals tab
5. Search the Individuals last name
6. Click on the Dropdown icon and Select Edit
7. Select Salutation as 'Mr'
8. Now enter the first name
9. Click on Save and Verify the first name */

test("Login to Salesforce and edit an Individual", async({page}) => {

   await page.goto("https://login.salesforce.com/?locale=in")
   await page.getByRole('textbox',{name: 'Username'}).fill('dilip@testleaf.com')
   await page.getByRole('textbox', { name: 'Password' }).fill('Leaf@123')
   await page.getByRole('button', { name: 'Log In' }).click()

    await page.click("//button[@title='App Launcher']");
    await page.click("(//button[@class='slds-button'])[2]");

    await page.click("//p[text()='Individuals']");
    await page.getByPlaceholder("Search this list...").fill(lastName);
    await page.keyboard.press("Enter");
    await page.click("(//button[@class='slds-button slds-button_icon-border slds-button_icon-x-small'])[1]");
    await page.click("//a[@title='Edit']");

    await page.click("(//a[@role='combobox'])[1]");
    await page.click("//a[@title='Mr.']");
    await page.getByPlaceholder("First Name").fill(firstName);
    await page.click("//button[@title='Save']");

    await page.waitForTimeout(2000);

    const verifyF_Name = await page.locator("(//tr[@class='slds-hint-parent']//a)[1]").innerText();
    expect(verifyF_Name).toContain(firstName);
    console.log(`Individual ${verifyF_Name} was saved`);
    
})