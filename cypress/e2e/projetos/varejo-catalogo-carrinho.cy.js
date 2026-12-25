import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';

// Simulação inspirada em projetos de varejo/catálogo (ex.: varejo e lojas no LinkedIn), no SauceDemo.
describe('Projeto simulado: varejo, catálogo e carrinho', () => {
  beforeEach(() => cy.login());

  it('ordena catálogo por nome Z-A e preço alto-baixo', () => {
    InventoryPage.sortBy('za');
    InventoryPage.productNames().first().should('contain.text', 'Test.allTheThings');
    InventoryPage.sortBy('hilo');
    InventoryPage.productPrices().then(($prices) => {
      const values = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      expect(values).to.deep.equal([...values].sort((a, b) => b - a));
    });
  });

  it('abre detalhe do produto, adiciona e volta ao catálogo', () => {
    cy.get('.inventory_item_name').first().click();
    cy.get('.inventory_details_name').should('be.visible');
    cy.get('[data-test^="add-to-cart"]').click();
    InventoryPage.cartBadge().should('have.text', '1');
    cy.get('[data-test="back-to-products"]').click();
    InventoryPage.title().should('have.text', 'Products');
  });

  it('continua comprando a partir do carrinho mantendo o item', () => {
    InventoryPage.addToCart('sauce-labs-onesie');
    InventoryPage.openCart();
    CartPage.continueShopping();
    InventoryPage.cartBadge().should('have.text', '1');
    InventoryPage.addToCart('sauce-labs-bolt-t-shirt');
    InventoryPage.cartBadge().should('have.text', '2');
  });
});
