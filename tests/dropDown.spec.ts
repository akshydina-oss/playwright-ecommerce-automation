import {test, expect, Locator} from '@playwright/test';
test ("verify Dropdown actions", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

   const Dropdown =  page.locator("#colors");

   await Dropdown.selectOption("Yellow");

   const selectedOption = await Dropdown.inputValue();

    expect(selectedOption.toLowerCase()).toBe("yellow");

    await page.waitForTimeout(3000);

    
})