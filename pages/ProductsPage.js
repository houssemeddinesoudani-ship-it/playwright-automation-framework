export class ProductsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productsLink = page.locator('a[href="/products"]');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.firstProductAddToCart = page.locator('.productinfo .add-to-cart').first();
    this.continueShoppingButton = page.getByRole('button', { name: /continue shopping/i });
    this.confirmationMessage = page.locator('#cartModal .modal-content');
  }

async goto() {
  await this.page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });
}

async gotoProducts() {
    await this.page.route('**/*', route => {
      const url = route.request().url();
      if (
        url.includes('doubleclick') ||
        url.includes('googlesyndication') ||
        url.includes('googleadservices') ||
        url.includes('adservice')
      ) {
        return route.abort();
      }
      return route.continue();
    });

    if (!this.page.url().includes('/products')) {
      await this.page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded'
      });
    }
    await this.searchInput.waitFor({ state: 'visible', timeout: 15000 });
  }

  async searchProduct(productName) {
    await this.gotoProducts();
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.page.locator('.features_items').waitFor({ state: 'visible', timeout: 15000 });
  }

  async openFirstProductAndAddToCart() {
    await this.firstProductAddToCart.scrollIntoViewIfNeeded();
    await this.firstProductAddToCart.waitFor({ state: 'visible', timeout: 15000 });
    await this.firstProductAddToCart.click({ force: true });
    await this.confirmationMessage.waitFor({ state: 'visible', timeout: 15000 });
  }