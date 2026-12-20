import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';

describe('Checkout', () => {
  beforeEach(() => {
    cy.login();
    cy.fixture('checkout').then(({ product }) => InventoryPage.addToCart(product));
    InventoryPage.openCart();
    CartPage.checkout();
  });

  it('completes a purchase', () => {
    cy.fixture('checkout').then(({ customer }) => CheckoutPage.fillInformation(customer));
    CheckoutPage.continue();
    CheckoutPage.summaryTotal().should('be.visible');
    CheckoutPage.finish();
    CheckoutPage.completeHeader().should('have.text', 'Thank you for your order!');
  });

  it('requires customer information (negative case)', () => {
    CheckoutPage.continue();
    CheckoutPage.error().should('be.visible').and('contain.text', 'First Name is required');
  });
});
