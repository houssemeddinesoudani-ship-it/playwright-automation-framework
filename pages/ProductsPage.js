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
    await this.gotoProducts();
  }

  async gotoProducts() {
    await this.page.route('**/*', (route) => {
      const url = route.request().url();
      if (
        url.includes('doubleclick.net') ||
        url.includes('googlesyndication.com') ||
        url.includes('googleadservices.com') ||
        url.includes('adservice.google')
      ) {
        return route.abort();
      }
      return route.continue();
    });

    if (!this.page.url().includes('/products')) {
      await this.page.goto('https://automationexercise.com/products', {
        waitUntil: 'domcontentloaded',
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
    const productCard = this.page.locator('.product-image-wrapper').first();
    await productCard.scrollIntoViewIfNeeded();

    const addButton = productCard.locator('.productinfo .add-to-cart').first();
    await addButton.waitFor({ state: 'visible', timeout: 15000 });
    await addButton.scrollIntoViewIfNeeded();
    await addButton.click({ force: true });

    try {
      await this.confirmationMessage.waitFor({ state: 'visible', timeout: 8000 });
    } catch {
      await addButton.scrollIntoViewIfNeeded();
      await addButton.click({ force: true });
      await this.confirmationMessage.waitFor({ state: 'visible', timeout: 15000 });
    }
  }
}