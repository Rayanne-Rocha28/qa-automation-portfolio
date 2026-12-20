class CartPage {
  items() { return cy.get('.cart_item'); }
  checkout() { cy.get('[data-test="checkout"]').click(); }
  continueShopping() { cy.get('[data-test="continue-shopping"]').click(); }
}
export default new CartPage();
