class LoginPage {
  constructor(page) { this.page = page; }
  async goto() { await this.page.goto('/'); }
  async login(user = 'standard_user', pass = 'secret_sauce') {
    await this.goto();
    await this.page.locator('[data-test="username"]').fill(user);
    await this.page.locator('[data-test="password"]').fill(pass);
    await this.page.locator('[data-test="login-button"]').click();
  }
  error() { return this.page.locator('[data-test="error"]'); }
}
module.exports = { LoginPage };
