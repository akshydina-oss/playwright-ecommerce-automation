import {test, expect, Locator} from "@playwright/test";

//Lambda
//const capabilities = {
   // browserName: 'Chrome',
   // browserVersion: 'latest',
   // "LT:Options": {
    //    platform: 'Windows 10',
    //    build: "playwright Test Build ",
       // name: "playwright Test Case",
     //   network: true,
      //  console: true,  
     //   video: true,
      //  tunnel: false,
       // tunnelName:"",
//geolocation:"",
    //    user: 'akshydina',
   // accessKey: 'LT_hWwrdfX8WfHQJqfqIiimnbWSRmpryK8k5fGxI6ZUlDcbvbn',
//    },

  //  };


test("verify Lambda Login Action", async ({page})=>{

 //   const browser = await chromium.connect(`wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`);

   // const context = await browser.newContext();
 //   const page = await context.newPage();
   
    await page.goto("https://ecommerce-playground.lambdatest.io/");
await page.locator('a.dropdown-toggle', {
  hasText: 'My account'
}).click();

await page.getByLabel('E-Mail Address').fill("akshydina@gmail.com");
await page.getByLabel('Password').fill("Password123");
await page.getByRole('button', {name: 'Login'}).click();

const header: Locator = page.getByRole('heading', {name: 'My Account'});
expect(header).toBeVisible();

await page.screenshot({path: "lambdaLogin.png", fullPage: true});


})