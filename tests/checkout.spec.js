import { test, expect } from '@playwright/test';


test('User can complete checkout successfully', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
  
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('temilade');
  await page.locator('[data-test="lastName"]').fill('kolawole');
  await page.locator('[data-test="postalCode"]').fill('101100');
  await page.locator('[data-test="continue"]').click();
  await expect(page).toHaveURL(/checkout-step-two/);
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await expect(page.getByText('Payment Information')).toBeVisible();
  await page.locator('[data-test="finish"]').click();
  await expect(page).toHaveURL(/checkout-complete/);
   await expect(page.getByText('Thank you for your order!')).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.locator('[data-test="generate-pdf-order"]').click();
  const download = await downloadPromise;
  await page.locator('[data-test="back-to-products"]').click();
});