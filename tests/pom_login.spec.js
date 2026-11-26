const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Test Login avec Page Object Model', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('test@example.com', 'WrongPassword123');

  await expect(loginPage.errorMessage).toContainText('Your email or password is incorrect!');
});