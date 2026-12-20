class LoginPage {
  visit() { cy.visit('/'); }
  fillUsername(user) { cy.get('[data-test="username"]').clear().type(user); }
  fillPassword(pass) { cy.get('[data-test="password"]').clear().type(pass, { log: false }); }
  submit() { cy.get('[data-test="login-button"]').click(); }
  fillAndSubmit(user, pass) { this.fillUsername(user); this.fillPassword(pass); this.submit(); }
  login(user, pass) { this.visit(); this.fillUsername(user); this.fillPassword(pass); this.submit(); }
  error() { return cy.get('[data-test="error"]'); }
}
export default new LoginPage();
