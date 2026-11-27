const { test, expect } = require('../fixtures/baseTest');

test('Parcours E2E avec Fixtures personnalisées', async ({ loginPage, productsPage }) => {
  // 1. التثبت من رسالة الخطأ عند فشل تسجيل الدخول
  await loginPage.goto();
  await loginPage.login('test@example.com', 'WrongPassword123');
  await expect(loginPage.errorMessage).toContainText('Your email or password is incorrect!');

  // 2. الدخول للمنتجات، البحث، والإضافة للسلة
  await productsPage.goto();
  await productsPage.searchProduct('Dress');
  await productsPage.openFirstProductAndAddToCart();
  await productsPage.searchProduct('Dress');
  await productsPage.openFirstProductAndAddToCart();
  await expect(productsPage.confirmationMessage).toBeVisible();
});

const testData = {
  invalidUser: {
    email: 'test@example.com',
    password: 'WrongPassword123',
    expectedError: 'Your email or password is incorrect!'
  },
  searchProducts: ['Dress', 'Top', 'Jeans']
};