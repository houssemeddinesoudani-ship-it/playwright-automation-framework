const { test, expect } = require('@playwright/test');

test.describe('Tests API - Automation Exercise', () => {
  const baseURL = 'https://automationexercise.com/api';

  test('GET - Récupérer la liste complète des produits', async ({ request }) => {
    // 1. Envoyer la requête GET
    const response = await request.get(`${baseURL}/productsList`);

    // 2. Vérifier le code statut HTTP
    expect(response.status()).toBe(200);

    // 3. Convertir la réponse en JSON
    const body = await response.json();

    // 4. Vérifier le code interne et la structure des données
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    // 5. Vérifier les propriétés du premier produit
    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('category');
  });

  test('POST - Rechercher un produit spécifique via API', async ({ request }) => {
    // 1. Envoyer une requête POST avec des données de formulaire (form)
    const response = await request.post(`${baseURL}/searchProduct`, {
      form: {
        search_product: 'top',
      },
    });

    // 2. Vérifier le statut HTTP et le contenu JSON
    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);

    // Vérifier qu'au moins un produit retourné correspond bien au mot-clé "top"
    const hasMatchingProduct = body.products.some((product) =>
      product.name.toLowerCase().includes('top')
    );
    expect(hasMatchingProduct).toBeTruthy();
  });

  test('POST - Test Négatif : Paramètre manquant sur searchProduct', async ({ request }) => {
    // Envoi d'un POST vide sans le paramètre obligatoire "search_product"
    const response = await request.post(`${baseURL}/searchProduct`);

    expect(response.status()).toBe(200);
    const body = await response.json();

    // L'API renvoie un responseCode 400 (Bad Request) dans son JSON
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, search_product parameter is missing');
  });
});