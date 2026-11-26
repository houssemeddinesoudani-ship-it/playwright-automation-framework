class LoginPage {
  constructor(page) {
    this.page = page;
    // تعريف العناصر (Locators) متاع الصفحة في بلاصة برك
    this.emailInput = page.locator('input[data-qa="login-email"]');
    this.passwordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.errorMessage = page.locator('p[style*="color: red"]');
  }

  // الوظائف (Actions) اللي نعملوهم في الصفحة هذي
  async goto() {
    await this.page.goto('https://automationexercise.com/login');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };