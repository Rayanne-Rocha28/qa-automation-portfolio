class CheckoutPage {
  fillInformation({ firstName, lastName, postalCode }) {
    cy.get('[data-test="firstName"]').type(firstName);
    cy.get('[data-test="lastName"]').type(lastName);
    cy.get('[data-test="postalCode"]').type(postalCode);
  }
  continue() { cy.get('[data-test="continue"]').click(); }
  error() { return cy.get('[data-test="error"]'); }
  summaryTotal() { return cy.get('.summary_total_label'); }
  finish() { cy.get('[data-test="finish"]').click(); }
  completeHeader() { return cy.get('.complete-header'); }
}
export default new CheckoutPage();
