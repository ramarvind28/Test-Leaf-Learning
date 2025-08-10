/* Value based xpath
//tagName[@attribute=‘attributeValue’]

Text based xpath
//tagName[text()=‘text value in DOM’]

Partial attribute based xpath
//tagName[contains(@attribute,’Partial Attribute of the attribute’)]

Partial text based xpath
//tagName[contains(@text(),’Partial text in the DOM)] 

Collection or index based XPath. The index value cannot go beyond 5

(//tagName[@attribute='attributeValue'])[index]


Launch http://leaftaps.com/opentaps​;
2. Enter username as demoSalesManager (Use : Attribute based)​
3. Enter password as crmsfa (Use : Attribute based)​
4. Click on Login (Use : Attribute based)​
5. Click on CRM/SFA (Use Partial Text based xpath)​
6. Click on Leads(Use Text based)
*/


import test from "@playwright/test"
test("XPathTest",async ({page}) => {

   await page.goto("http://leaftaps.com/opentaps/control/main")
   await page.locator('//input[@id="username"]').fill("democsr2")
   await page.locator('//input[@id="password"]').fill("crmsfa")
   await page.locator('//input[@class="decorativeSubmit"]').click()
   await page.locator('//a[contains(text(),"CRM")]').click()
   await page.locator('//a[text()="Leads"]').click()
    
})