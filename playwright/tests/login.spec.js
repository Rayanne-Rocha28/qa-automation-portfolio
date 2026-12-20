const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login', () => {
  test('valid credentials reach products', async ({ page }) => {
    await new LoginPage(page).login();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });
  test('invalid credentials show error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login('standard_user', 'wrong_password');
    await expect(login.error()).toBeVisible();
  });
  test('locked out user is blocked', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login('locked_out_user', 'secret_sauce');
    await expect(login.error()).toContainText('locked out');
  });
});
