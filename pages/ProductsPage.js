class ProductsPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.firstProductLink = page.locator('a[href^="/product_details/"]').first();
    this.addToCartButton = page.getByRole('button', { name: /Add to cart/i });
    this.confirmationMessage = page.getByText('Your product has been added to cart.');
  }

  async goto() {
    // domcontentloaded évite d'attendre les régies publicitaires lentes
    await this.page.goto('https://automationexercise.com/products', {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    });
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async openFirstProductAndAddToCart() {
    await this.firstProductLink.click({ force: true });
    await this.addToCartButton.click();
  }
}

module.exports = { ProductsPage };