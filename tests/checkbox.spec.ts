import { test, expect, Locator} from '@playwright/test';
test("verify checkbox actions" , async({page})=> {

 await page.goto("https://testautomationpractice.blogspot.com/");

    const days: string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    const dayCheckboxes: Locator[] = days.map(index=> page.getByLabel(index));

     for(const checkbox of dayCheckboxes){
        await checkbox.check();

     
       await expect(checkbox).toBeChecked();

     }


        for (const checkbox of dayCheckboxes){
            await checkbox.uncheck();

            await expect(checkbox).not.toBeChecked();
        }
        

        for (const checkbox of dayCheckboxes.slice(3)){
            await checkbox.check();
            await expect(checkbox).toBeChecked();

        }

        await page.waitForTimeout(3000);
     }) 