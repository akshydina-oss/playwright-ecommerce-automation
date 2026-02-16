import {test, expect} from '@playwright/test';

test("launch browser and verify title", async({page}) =>{
    await page.goto("https://demoqa.com/");
    await expect(page).toHaveTitle("akshaya");
        
})
