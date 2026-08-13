import { test, expect } from '@playwright/test';

test.describe('SauceDemo Products & Sorting Tests', () => {

  // Automatically runs before EVERY test in this file
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory/);
  });

test('User can add a product to the cart', async ({ page }) => {
  
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await page.locator('[data-test="continue-shopping"]').click();
});


test('User can sort products by price from low to high', async ({ page }) => {

    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
//   here's to get all my prices
    const prices = await page.locator('.inventory_item_price').allTextContents();
  
    const numericPrices = prices.map((price) =>
      Number(price.replace('$', ''))
    );
  
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
  
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');
  });

  test('User can sort products by price from high to low', async ({ page }) => {
    // Select "hilo" for High to Low
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map((price) => Number(price.replace('$', '')));

    // Check descending order: b - a (highest first)
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => b - a));
  });

  test('User can sort products alphabetically from Z to A', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('za');

    const titles = await page.locator('.inventory_item_name').allTextContents();
    
    // Check descending alphabetical order
    const expectedTitles = [...titles].sort((a, b) => b.localeCompare(a));
    expect(titles).toEqual(expectedTitles);
  });
});