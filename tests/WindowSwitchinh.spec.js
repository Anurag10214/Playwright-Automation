const {test,expect}= require('@playwright/test');

test("window switching",async({browser})=>
{
    const context= await browser.newContext();
    const page= await context.newPage();  
    const username= page.locator("#username");
    await page.goto ("https://rahulshettyacademy.com/loginpagePractise/");
    const docLink= page.locator('[href*="documents-request"]');
    const [newPage]= await Promise.all(
        [context.waitForEvent('page'),docLink.click()
        ]) 
    const text= await newPage.locator('[href*="@rahul"]').textContent();
    console.log(text);
    const arrayText= text.split("@");
    const domain= arrayText[1].split(" ")[0]
    await username.fill(domain);
    console.log(await username.inputValue());
     await page.pause();
   





})