import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';
import { calculateTotals, validatePayment } from '../../support/domain/paymentSimulation';

// Simulação de portfólio inspirada em projetos de e-commerce/checkout do LinkedIn.
// Alvo E2E: SauceDemo (público). Regras PIX/boleto/cartão/híbrido: mock local genérico.
describe('Projeto simulado: e-commerce, checkout e pagamentos', () => {
  it('calcula subtotal, imposto e total de vários itens', () => {
    cy.fixture('projetos/pagamentos').then(({ items }) => {
      expect(calculateTotals(items)).to.deep.equal({ subtotal: 49.97, tax: 4, total: 53.97 });
    });
  });

  it('valida métodos de pagamento cartão, PIX, boleto e híbrido', () => {
    cy.fixture('projetos/pagamentos').then(({ cartaoValido, cartaoInvalido }) => {
      expect(validatePayment('cartao', cartaoValido).approved).to.eq(true);
      expect(validatePayment('cartao', cartaoInvalido).error).to.contain('cartão inválido');
      expect(validatePayment('pix').status).to.eq('aguardando_confirmacao_pix');
      expect(validatePayment('boleto').status).to.eq('boleto_gerado');
      expect(validatePayment('hibrido', { pixAmount: 20, cardAmount: 30 }).approved).to.eq(true);
      expect(validatePayment('hibrido', { pixAmount: 20 }).approved).to.eq(false);
    });
  });

  it('conclui checkout demo com dois produtos e confere resumo', () => {
    cy.login();
    InventoryPage.addToCart('sauce-labs-backpack');
    InventoryPage.addToCart('sauce-labs-bike-light');
    InventoryPage.cartBadge().should('have.text', '2');
    InventoryPage.openCart();
    CartPage.items().should('have.length', 2);
    CartPage.checkout();
    cy.fixture('checkout').then(({ customer }) => CheckoutPage.fillInformation(customer));
    CheckoutPage.continue();
    cy.get('.summary_subtotal_label').should('contain.text', '39.98');
    CheckoutPage.summaryTotal().should('contain.text', '43.18');
    CheckoutPage.finish();
    CheckoutPage.completeHeader().should('have.text', 'Thank you for your order!');
  });

  it('cancela checkout e volta ao carrinho sem perder itens', () => {
    cy.login();
    InventoryPage.addToCart('sauce-labs-backpack');
    InventoryPage.openCart();
    CartPage.checkout();
    cy.get('[data-test="cancel"]').click();
    CartPage.items().should('have.length', 1);
  });
});
