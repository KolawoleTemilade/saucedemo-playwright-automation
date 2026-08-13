import { test, expect } from '@playwright/test';
test.describe('Authentication tests', () => {
  
    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
    });

    test('test with valid credentials', async ({ page }) => {
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL(/inventory/);
        await expect(page.getByText('Products')).toBeVisible();
      });
      
      
      test('test for invalid credentials', async ({ page }) => {
       
        await page.locator('[data-test="username"]').fill('standard');
        await page.locator('[data-test="password"]').fill('ecret');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toBeVisible();
        await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
      });
})
