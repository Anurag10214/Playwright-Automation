const {test,expect}= require('@playwright/test');

test('login page and add item to cart',async({page})=>{

    const email= "anurag10214@gmail.com";
    const pass= "Ateet@123";

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill(pass);
    await page.getByRole('button',{name:"Login"}).click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();
    await page.locator('.card-body').filter({hasText:"ZARA COAT 3"}).getByRole('button',{name:" Add To Cart"}).click();
    //await page.locator("div li").waitFor();
    await page.waitForTimeout(5000);
    await expect (page.getByText("ZARA COAT 3")).toBeVisible();
    //await page.getByRole('button',{name:"Checkout"}).click();
    await page.getByRole('button', { name: 'Cart 1' })
    
    await page.getByPlaceholder('Select Country').pressSequentially("ind");
    await page.getByRole('button',{name:"India"}).nth(1).click();
    await page.getByRole('button',{name:"Place Order "}).click();
    await except(page.getByText(" Thankyou for the order. ")).toBeVisible();








});