const { test, expect } = require('@playwright/test');

test("Browser contect playwright test", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});

test("page playwright test", async ({ page }) => {
    await page.goto("https://www.nvidia.com/en-in/");
    console.log(await page.title());
});

test("page playwright testing", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    const email = page.locator("#userEmail");
    const pass = page.locator("#userPassword");
    const btn = page.locator("#login");

    await email.fill("vjdkdsoj@yopmail.com");
    await pass.fill("dfjkfdk");
    await btn.click();

    await page.locator('a.text-reset').click();
    await page.locator('#firstName').fill("anurag");
    await page.locator('#lastName').fill("singh");
    await page.locator("#userEmail").fill("anurag10214@gmail.com");
    await page.locator("//input[@id='userMobile']").fill("9455619006");
    await page.locator("//input[@value='Male']").click();
    await page.locator('#userPassword').fill("Ateet@123");
    await page.locator('#confirmPassword').fill("Ateet@123");
    await page.locator("input[type='checkbox']").click();
    await page.locator('input[name="login"]').click();
    await page.pause();
});

test.only("page playwright testing page2", async ({ page }) => {
    await page.goto("https://demo.testautomationtv.com/lists-dropdowns");
    const dropdown = page.locator('//select[@name="favoriteColor"]');

    await dropdown.selectOption("blue");
    await page.pause();
});


