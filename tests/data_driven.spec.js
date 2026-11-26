const { test, expect } = require('../fixtures/baseTest');
const testData = require('../test-data/users.json');

test('Vérification échec de connexion via fichier JSON', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login(testData.invalidUser.email, testData.invalidUser.password);
  await expect(loginPage.errorMessage).toContainText(testData.invalidUser.expectedError);
});

for (const product of testData.searchProducts) {
  test(`Recherche et ajout au panier du produit : ${product}`, async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.searchProduct(product);
    await productsPage.openFirstProductAndAddToCart();
    await expect(productsPage.confirmationMessage).toBeVisible();
  });
}