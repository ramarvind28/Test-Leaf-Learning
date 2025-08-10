import test from "@playwright/test"
test('Page Fixture', async ({page}) => {

    await page.goto("https://www.amazon.com")

    await page.waitForTimeout(10000);
})


/*

CSS : Cascading Style sheets
id attribute
1. #attributeValue -> #username
2. [id='username']
3. tagname[attributeName='attributeValue'] -> input[id='username']


name attribute:
1. [name='USERNAME']
2. tagname[attributeName='attributeValue'] -> input[name='USERNAME']


class attribute:
1. .attributeValue -> .decorativeSubmit
2. [class='decorativeSubmit']
3. tagname[attributeName='attributeValue'] -> input[class='decorativeSubmit']


.input r4 wide mb16 mt8 username -> it wll not work
.input.r4.wide.mb16.mt8.username -> it will work


text value:
text='textvalue' -> `text='CRM/SFA'` */