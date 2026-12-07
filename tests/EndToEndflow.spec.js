const {test,expect}= require('@playwright/test');

test("end to end add to cart", async({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    const email = page.locator("#userEmail");
    const pass = page.locator("#userPassword");
    const btn = page.locator("#login");
    const prod=  page.locator(".card-body ");
    const productName = 'ZARA COAT 3';
    const emailid= 'anurag10214@gmail.com'
    await email.fill("anurag10214@gmail.com");
    await pass.fill("Ateet@123");
    await btn.click();
    await page.waitForLoadState('networkidle');
    const title= await page.locator(".card-body b").allTextContents();
    console.log(title);
    const count= await page.locator(".card-body b").count();
    console.log(count);
    //await page.pause();
    for ( let i=0;i<count;i++){
        if(await prod.nth(i).locator("b").textContent()===productName){
            await prod.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
       await page.locator("div li").first().waitFor();
       const bool= await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
       expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
      await page.getByPlaceholder('Select Country').pressSequentially("ind")
      const dropdown = page.locator(".ta-results");
     await dropdown.waitFor(); 
    const optionsCount = await dropdown.locator("button").count();
     for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }

   expect(page.locator(".user__name [type='text']").first()).toHaveText(emailid);
    await page.locator(".action__submit").click();
   
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

      await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
   await page.pause();


    
    
});