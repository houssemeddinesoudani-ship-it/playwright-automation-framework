const { test, expect } = require('@playwright/test');
const { ProductsPage } = require('../pages/ProductsPage');

test('Recherche et ajout au panier via POM', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  await productsPage.goto();
  await productsPage.searchProduct('Dress');
  await productsPage.openFirstProductAndAddToCart();

  await expect(productsPage.confirmationMessage).toBeVisible();
});