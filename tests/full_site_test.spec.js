const { test, expect } = require('@playwright/test');

test('Comprehensive Web Automation & UI Test', async ({ page }) => {
  // 1. الدخول للموقع
  await page.goto('https://automationexercise.com/');

  // 2. تحديد النقر على زر Signup / Login
  const loginBtn = page.locator('a[href="/login"]');
  await loginBtn.click();

  // 3. التأكد من عنوان اللوجن (لاحظ توحيد اسم المتغير loginHeader)
  const loginHeader = page.locator('.login-form h2');
  await expect(loginHeader).toHaveText('Login to your account');

  // 4. تعبئة بيانات الدخول
  await page.locator('input[data-qa="login-email"]').fill('test@example.com');
  await page.locator('input[data-qa="login-password"]').fill('WrongPassword123');

  // 5. الضغط على زر اللوجن
  await page.locator('button[data-qa="login-button"]').click();

  // 6. التثبت من ظهور رسالة الخطأ
  const errorMessage = page.locator('p[style*="color: red"]');
  await expect(errorMessage).toContainText('Your email or password is incorrect!');

  // 7. الذهاب لصفحة المنتجات
  const productsBtn = page.locator('a[href="/products"]');
  await productsBtn.click();

  // 8. التأكد من تغيير الـ URL
  await expect(page).toHaveURL(/.*products/);
});