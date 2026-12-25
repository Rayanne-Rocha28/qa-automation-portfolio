import { validateTransaction, applyTransaction } from '../../support/domain/financeSimulation';

// Simulação inspirada em projeto financeiro do LinkedIn. API pública JSONPlaceholder + regras locais genéricas.
describe('Projeto simulado: financeiro e validações de API', () => {
  it('valida transação PIX e rejeita chave ausente', () => {
    expect(validateTransaction({ accountId: 'demo-1', amount: 50, type: 'pix', pixKey: 'demo@exemplo.com' }).valid).to.eq(true);
    expect(validateTransaction({ accountId: 'demo-1', amount: 50, type: 'pix' }).errors).to.include('Chave PIX é obrigatória');
  });

  it('aplica crédito/débito e bloqueia saldo insuficiente', () => {
    expect(applyTransaction(100, { accountId: 'demo-1', amount: 25.5, type: 'credito' }).balance).to.eq(125.5);
    expect(applyTransaction(100, { accountId: 'demo-1', amount: 40, type: 'boleto' }).balance).to.eq(60);
    expect(applyTransaction(10, { accountId: 'demo-1', amount: 20, type: 'debito' }).errors).to.include('Saldo insuficiente');
  });

  it('consulta API pública com contrato mínimo e filtro', () => {
    cy.request('https://jsonplaceholder.typicode.com/users/1').then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body).to.include.keys(['id', 'name', 'email', 'address']);
      expect(body.email).to.match(/@/);
    });
    cy.request('https://jsonplaceholder.typicode.com/posts?userId=1').then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.length).to.be.greaterThan(0);
      body.forEach((post) => expect(post.userId).to.eq(1));
    });
  });

  it('cria registro simulado via API e trata 404', () => {
    cy.request('POST', 'https://jsonplaceholder.typicode.com/posts', {
      title: 'Transação demo', body: 'Simulação de portfólio', userId: 1,
    }).then(({ status, body }) => {
      expect(status).to.eq(201);
      expect(body.title).to.eq('Transação demo');
    });
    cy.request({ url: 'https://jsonplaceholder.typicode.com/posts/999999', failOnStatusCode: false })
      .its('status').should('eq', 404);
  });
});
