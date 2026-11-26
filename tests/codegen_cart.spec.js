const { test, expect } = require('@playwright/test');

test('Recherche produit et ajout au panier', async ({ page }) => {
  // 1. Accès direct à la page Products (évite les popups publicitaires de navigation)
  await page.goto('https://automationexercise.com/products');

  // 2. Recherche d'un produit
  await page.locator('#search_product').fill('Dress');
  await page.locator('#submit_search').click();

  // 3. Ouverture de la fiche du premier produit trouvé (sélecteur CSS stable)
  await page.locator('a[href^="/product_details/"]').first().click();

  // 4. Ajout au panier (utilisation d'une expression régulière pour ignorer l'icône)
  await page.getByRole('button', { name: /Add to cart/i }).click();

  // 5. Assertion : Vérification de la confirmation d'ajout
  const confirmationMessage = page.getByText('Your product has been added to cart.');
  await expect(confirmationMessage).toBeVisible();
});