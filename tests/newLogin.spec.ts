import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/');
  await page.getByRole('button', { name: ' My account' }).click();
  await page.locator('html').click();
  await page.getByRole('textbox', { name: 'E-Mail Address' }).click();
  await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('akshydina@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();

  await page.getByRole('button', {name: 'All categories'}).click();
  await page.getByRole('link', {name: 'Phones & PDAs'}).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator("#mz-product-grid-image-29-212469").click();

  const prodcode = page.locator('#entry_216820');
  await expect(prodcode).toHaveText('Product Code: Product 2');
await  page.screenshot({ path: 'productscreenshot.png' });


});

