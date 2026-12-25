# Projetos do LinkedIn → simulações de automação

> **Importante:** nada aqui é código, dado, tela ou sistema de cliente. São
> **simulações de portfólio** inspiradas nos *tipos de projeto e fluxos* que
> constam no LinkedIn de Rayanne (JBQ.Global), implementadas em alvos públicos
> de demonstração (SauceDemo, JSONPlaceholder) e em regras locais genéricas
> (mocks). Servem para mostrar como ela testaria esses fluxos.

## Mapeamento

| Projeto/fluxo no LinkedIn | Simulação neste repositório | O que valida |
|---|---|---|
| One iPlace / Grupo Herval, Armazém Paraíba, Fugini, Presentes Mickey (varejo/e-commerce) | `cypress/e2e/projetos/varejo-catalogo-carrinho.cy.js` | catálogo, ordenação nome/preço, detalhe do produto, carrinho, continuar comprando |
| Checkout, carrinho e pagamentos cartão/PIX/boleto/híbrido (JBQ.Global) | `cypress/e2e/projetos/ecommerce-checkout-pagamentos.cy.js` + `cypress/support/domain/paymentSimulation.js` | totais/imposto, validação de cartão, PIX, boleto, pagamento híbrido, checkout completo e cancelamento |
| Galápagos Capital (financeiro), APIs | `cypress/e2e/projetos/financeiro-api-validacoes.cy.js`, `api/financeiro-simulacao.postman_collection.json`, `cypress/support/domain/financeSimulation.js` | transação PIX/crédito/débito/boleto, saldo insuficiente, contrato de API, filtro, POST 201, 404 |
| Cadastro e regras de negócio (história real: senha sem caracteres especiais) | `cypress/e2e/projetos/cadastro-regras-negocio.cy.js` + `cypress/support/domain/registrationSimulation.js` | cadastro válido, regressão da regra da senha, combinações de validações, tela simulada |
| GMUD/releases, regressão e smoke (JBQ.Global) | `cypress/e2e/projetos/regressao-release.cy.js` | smoke login→catálogo→carrinho→logout, regressão ao remover item |
| OCQ e demais projetos web/mobile | cobertos pelos fluxos acima (web responsivo/demo) e pela suíte existente de login/acessibilidade | autenticação, usabilidade básica, acessibilidade consultiva |
| BDD/Gherkin | `cypress/e2e/bdd/projetos-checkout.feature` | checkout em linguagem de negócio |
| Robot Framework | `robot/tests/projetos_ecommerce.robot` | catálogo/carrinho e checkout legíveis |

## O que é real × simulação
- **Real:** a experiência profissional (Cypress/JavaScript, Robot, Postman/API, SQL, SAP, Jira/Azure/Git/BDD), os tipos de fluxo testados e a história da regra da senha no cadastro.
- **Simulação:** todo o código deste repositório, os dados (fixtures “demo”), as regras de pagamento/financeiro genéricas e os sites públicos usados como alvo.
- **Playwright** continua sendo apenas estudo/portfólio, não experiência profissional.

## Como rodar só as simulações de projetos
```bash
npm install
npm run test:projetos        # Cypress: cypress/e2e/projetos + BDD de checkout
npm run test:api:financeiro  # Newman: coleção financeira simulada
pip install -r robot/requirements.txt && robot robot/tests/projetos_ecommerce.robot
```
