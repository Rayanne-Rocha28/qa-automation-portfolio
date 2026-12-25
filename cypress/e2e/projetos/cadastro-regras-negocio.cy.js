import { validateRegistration } from '../../support/domain/registrationSimulation';

// História real relatada por Rayanne: regra de cadastro em que a senha não permitia
// caracteres especiais e falhava numa combinação específica. Aqui é simulação local.
describe('Projeto simulado: cadastro e regra da senha', () => {
  it('aceita cadastro válido', () => {
    cy.fixture('projetos/cadastro').then(({ valido }) => {
      expect(validateRegistration(valido)).to.deep.equal({ valid: true, errors: [] });
    });
  });

  it('rejeita senha com caractere especial (regressão do defeito relatado)', () => {
    cy.fixture('projetos/cadastro').then(({ senhaComEspecial }) => {
      const result = validateRegistration(senhaComEspecial);
      expect(result.valid).to.eq(false);
      expect(result.errors).to.include('Senha não permite caracteres especiais');
    });
  });

  it('combina validações: e-mail inválido, senha curta e nome vazio', () => {
    cy.fixture('projetos/cadastro').then(({ emailInvalido }) => {
      expect(validateRegistration(emailInvalido).errors).to.include('E-mail inválido');
    });
    expect(validateRegistration({ name: '', email: 'a@b.com', password: 'abc' }).errors)
      .to.include.members(['Nome é obrigatório', 'Senha deve ter ao menos 8 caracteres']);
  });

  it('exibe a regra numa tela simulada de cadastro', () => {
    cy.visit('/');
    cy.document().then((doc) => {
      doc.body.innerHTML = `
        <h1>Cadastro demo</h1>
        <label>Senha <input id="senha" type="password"></label>
        <button id="cadastrar">Cadastrar</button><p id="erro"></p>`;
      // Script inserido via innerHTML não executa; anexa o handler diretamente.
      doc.getElementById('cadastrar').onclick = () => {
        const v = doc.getElementById('senha').value;
        doc.getElementById('erro').textContent =
          /[^A-Za-z0-9]/.test(v) ? 'Senha não permite caracteres especiais' : 'Cadastro válido';
      };
    });
    cy.get('#senha').type('Senha@123');
    cy.get('#cadastrar').click();
    cy.get('#erro').should('have.text', 'Senha não permite caracteres especiais');
    cy.get('#senha').clear().type('Senha123');
    cy.get('#cadastrar').click();
    cy.get('#erro').should('have.text', 'Cadastro válido');
  });
});
