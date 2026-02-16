import {test, expect, Locator}  from '@playwright/test';

test("verify Input Action", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const name:Locator = page.locator("#name");
    await name.fill("Akshaya");


const enteredname = await name.inputValue();
console.log("Entered Name is: "+enteredname);
    expect(enteredname).toBe("Arvind");


})

