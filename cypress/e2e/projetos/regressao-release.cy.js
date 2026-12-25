import InventoryPage from '../../pages/InventoryPage';

// Smoke/regressão de release: fluxos críticos que precisam estar verdes antes de publicar.
describe('Projeto simulado: smoke e regressão de release', () => {
  it('smoke: login, catálogo, carrinho e logout', () => {
    cy.login();
    InventoryPage.title().should('have.text', 'Products');
    InventoryPage.addToCart('sauce-labs-backpack');
    InventoryPage.cartBadge().should('have.text', '1');
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').click();
    cy.get('[data-test="login-button"]').should('be.visible');
  });

  it('regressão: remover item não afeta os demais do carrinho', () => {
    cy.login();
    InventoryPage.addToCart('sauce-labs-backpack');
    InventoryPage.addToCart('sauce-labs-bike-light');
    InventoryPage.removeFromCart('sauce-labs-backpack');
    InventoryPage.cartBadge().should('have.text', '1');
    InventoryPage.openCart();
    cy.get('.cart_item').should('have.length', 1).and('contain.text', 'Bike Light');
  });
});
