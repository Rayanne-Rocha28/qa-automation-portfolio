# Portfolio QA Rayanne Rocha

[![CI](https://github.com/Rayanne-Rocha28/qa-automation-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Rayanne-Rocha28/qa-automation-portfolio/actions/workflows/ci.yml)

Portfólio de automação de testes de Maria Rayanne Rocha Silva, engenheira de software/QA com cerca de 5 anos de experiência em testes web, mobile, API e automação (Cypress/JavaScript, Robot Framework, Postman, validação SQL).

## Stack
- Cypress + JavaScript (E2E web: login, carrinho, checkout, ordenação e acessibilidade com axe-core; Page Objects + fixtures)
- Playwright + JavaScript (E2E + API, Page Objects, relatório HTML)
- Robot Framework (cenários legíveis/BDD)
- Testes de API (coleção Postman/Newman: contrato/schema, filtro, POST 201, DELETE e caso negativo 404)
- GitHub Actions (CI a cada push/PR: Cypress + API, com relatório Mochawesome e screenshots como artefato)

## Como rodar
```bash
npm install
npm run test:e2e   # Cypress headless
npm run test:open  # Cypress interativo
npm run test:api   # Newman + coleção Postman
```

Robot Framework:
```bash
pip install -r robot/requirements.txt
robot robot/tests/
```

## Estrutura
- `cypress/e2e/` — testes E2E independentes (login válido/inválido/bloqueado, carrinho, ordenação por preço, checkout completo e negativo, acessibilidade)
- `cypress/pages/` — Page Objects (Login, Inventory, Cart, Checkout)
- `cypress/fixtures/` — massa de dados de demonstração separada dos testes
- `robot/tests/` — cenários Robot Framework
- `api/` — coleção Postman/Newman de API pública: contrato/schema, tempos de resposta e caso negativo
- `docs/test-strategy.md` — estratégia, riscos e critérios de aceite
- `.github/workflows/ci.yml` — pipeline de CI

> Projeto de portfólio com sites/APIs públicos de demonstração. Nenhum dado de cliente.

## English

Test automation portfolio by Maria Rayanne Rocha Silva, software/QA engineer with ~5 years in web, mobile and API testing.

- **Cypress + JavaScript** — E2E on a public demo store: login (valid/invalid/locked-out), cart, price sorting, full and negative checkout, advisory accessibility scans with axe-core. Page Objects, fixtures and independent specs.
- **API testing** — Postman collection run by Newman: contract/schema assertions, filtering, POST/DELETE and a 404 negative case.
- **Robot Framework** — readable BDD-style login scenario.
- **CI** — GitHub Actions on every push/PR (Cypress + API), publishing a Mochawesome HTML report and failure screenshots as artifacts.

Run: `npm install && npm test` (E2E + API). Demo sites/APIs only; no client data.

## Playwright
```bash
npm install
npx playwright install chromium
npm run test:playwright
```

## Projetos do LinkedIn → simulações de automação

Automações **simuladas** inspiradas nos projetos/fluxos do LinkedIn de Rayanne
(varejo/e-commerce, checkout e pagamentos cartão/PIX/boleto/híbrido, financeiro/APIs,
cadastro e regras de negócio, regressão/release), sem código ou dados de clientes:
alvos públicos demo (SauceDemo, JSONPlaceholder) e regras locais genéricas.

- `cypress/e2e/projetos/` — e-commerce/checkout/pagamentos, varejo/catálogo/carrinho,
  financeiro/API, cadastro (regra da senha) e smoke/regressão de release
- `cypress/support/domain/` — regras genéricas simuladas (pagamento, cadastro, financeiro)
- `cypress/e2e/bdd/projetos-checkout.feature` — checkout em BDD/Gherkin
- `robot/tests/projetos_ecommerce.robot` — catálogo/carrinho e checkout em Robot
- `api/financeiro-simulacao.postman_collection.json` — API financeira simulada (Newman)
- `docs/projetos-linkedin-simulacoes.md` — mapeamento projeto → simulação, real × simulação

```bash
npm run test:projetos
npm run test:api:financeiro
```
