# Estratégia de testes

## Pirâmide e escopo
- API (contrato/schema, negativo) > E2E críticos (login, carrinho, checkout) > exploratório manual.
- Acessibilidade (axe-core, WCAG 2 A/AA) como varredura consultiva no site demo de terceiros:
  violações são registradas no relatório sem falhar o CI; num produto próprio, o gate
  seria impacto serious/critical.

## Matriz de risco
| Área | Risco | Cobertura automatizada |
|---|---|---|
| Autenticação | acesso indevido / usuário bloqueado | login válido, inválido e locked-out |
| Carrinho | item/preço errado, badge inconsistente | adicionar, remover, ordenação por preço |
| Checkout | compra incompleta, validação ausente | fluxo completo + caso negativo sem dados |
| API | quebra de contrato silenciosa | schema/tipos, filtro, POST 201, DELETE, 404 |
| Acessibilidade | barreiras WCAG | axe-core nas páginas de login e produtos |

## Critérios de aceite
- Smoke verde no CI a cada push/PR; defeitos críticos zerados.
- Evidência anexada: relatório Mochawesome + screenshots de falha como artefato do CI.
- Testes independentes, massa em fixtures, seletores estáveis (`data-test`).
