const { test, expect } = require('@playwright/test');

test('Negative Test: Login with wrong password', async ({ page }) => {
  // 1. الدخول لموقع المتجر
  await page.goto('https://www.saucedemo.com/');

  // 2. تعبئة بيانات خاطئة
  await page.fill('#user-name', 'wrong_user');
  await page.fill('#password', 'wrong_password');

  // 3. الضغط على زر تسجيل الدخول
  await page.click('#login-button');

  // 4. Assertion: التثبت من ظهور رسالة الخطأ المناسبة
  const errorMessage = page.locator('.error-message-container');
  await expect(errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
});