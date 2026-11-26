const { test, expect } = require('@playwright/test');

test('تست تسجيل الدخول الناجح', async ({ page }) => {
  // 1. الدخول للـ Login
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2. تعبئة البيانات
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  // 3. التحقق الأوتوماتيكي (Assertion)
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});