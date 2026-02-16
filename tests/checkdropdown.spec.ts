import {test, expect, Locator}  from '@playwright/test';
import { text } from 'node:stream/consumers';

test("verify Check Dropdown Action", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");    

    const colorOptions: string[] = (await page.locator('#colors>option').allTextContents()).map(text => text.trim());
    console.log("Color Options: " + colorOptions);

    expect (colorOptions).toEqual(["Red", "blue", "Green", "Yellow", "Red", "White", "Green"]);

})


