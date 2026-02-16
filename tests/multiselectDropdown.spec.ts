import {test, expect, Locator}  from '@playwright/test';
test("verify Multiselect Dropdown Action", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const multiselect:Locator = page.locator("#colors");
    await multiselect.selectOption(["Red","Blue","Green"]);


   await expect(multiselect).toHaveValues(["red","blue","green"]);  





})