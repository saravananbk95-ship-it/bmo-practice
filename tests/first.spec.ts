
import { test, expect } from '@playwright/test';

test('Saucedemo login works', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    // Verify products page is visible
    await expect(page.locator('.inventory_list')).toBeVisible();

});
