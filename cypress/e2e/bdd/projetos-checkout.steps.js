import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

Given('que estou logada na loja demo', () => { cy.login(); });
When('adiciono um produto ao carrinho e finalizo a compra', () => {
  InventoryPage.addToCart('sauce-labs-backpack');
  InventoryPage.openCart();
  CartPage.checkout();
  CheckoutPage.fillInformation({ firstName: 'Cliente', lastName: 'Demo', postalCode: '00000-000' });
  CheckoutPage.continue();
  CheckoutPage.finish();
});
Then('devo ver a confirmação do pedido', () => {
  CheckoutPage.completeHeader().should('have.text', 'Thank you for your order!');
});
