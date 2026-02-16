import {test,expect, Locator} from "@playwright/test";

test("verify Input Action", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const name:Locator = page.locator("#name");
    await name.fill("Akshaya"); 

    const email:Locator = page.locator("#email");
    await email.fill("akshydina@gmail.com");

    const enteredname = await name.inputValue();
    console.log("Entered Name is: "+enteredname);
    
    const enteredemail = await email.inputValue();
    console.log("Entered Email is: "+enteredemail);

    if(enteredemail == "akshydina@gmail.com" )
    {
        await expect(enteredemail).toBe("akshydina@gmail.com");
    }
    else
    {
        console.log("Email is incorrect");
    }
})