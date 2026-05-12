import { test, expect } from '@playwright/test';
import { login } from './helpers';

test('checkout completo com sucesso', async ({ page }) => {
    await login(page);

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page.locator('[data-test="inventory-item-name"]'))
        .toContainText('Sauce Labs Backpack');

    await page.locator('[data-test="checkout"]').click();

    await page.locator('[data-test="firstName"]').fill('Antonio');
    await page.locator('[data-test="lastName"]').fill('Lucas');
    await page.locator('[data-test="postalCode"]').fill('14620000');

    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="payment-info-label"]'))
        .toBeVisible();

    await expect(page.locator('[data-test="total-label"]'))
        .toContainText('Total');

    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('[data-test="complete-header"]'))
        .toContainText('Thank you for your order!');
});