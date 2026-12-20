const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.beforeEach(async ({ page }) => { await new LoginPage(page).login(); });

test('adds and removes a product from cart', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});

test('completes checkout', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Rayanne');
  await page.locator('[data-test="lastName"]').fill('Rocha');
  await page.locator('[data-test="postalCode"]').fill('62823-000');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
