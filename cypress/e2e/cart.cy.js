import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';

describe('Cart', () => {
  beforeEach(() => cy.login());

  it('adds a product to the cart', () => {
    InventoryPage.addToCart('sauce-labs-backpack');
    InventoryPage.cartBadge().should('have.text', '1');
    InventoryPage.openCart();
    CartPage.items().should('have.length', 1);
  });

  it('removes a product and clears the badge', () => {
    InventoryPage.addToCart('sauce-labs-backpack');
    InventoryPage.removeFromCart('sauce-labs-backpack');
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('sorts products by price, low to high', () => {
    InventoryPage.sortBy('lohi');
    InventoryPage.productPrices().then(($prices) => {
      const values = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      expect(values).to.deep.equal([...values].sort((a, b) => a - b));
    });
  });
});
