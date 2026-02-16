import {test, expect, Locator} from '@playwright/test';
import { text } from 'node:stream/consumers';

test("verify Duplicates Dropdown Action", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");    

    const colorOptions:string[] = (await page.locator("#colors>option").allTextContents()).map(text => text.trim());



  //  const originalArray:string[] = colorOptions;
   console.log("Original Array: "+colorOptions);

    const uniqueArray:string[] = Array.from(new Set(colorOptions));
    console.log("Unique Array: "+uniqueArray);

    if(colorOptions.length == uniqueArray.length){

        console.log("No duplicates found.");
    } else {
        console.log("Duplicates found.");
    }         
    
    expect(colorOptions.length).toEqual(uniqueArray.length);
})

