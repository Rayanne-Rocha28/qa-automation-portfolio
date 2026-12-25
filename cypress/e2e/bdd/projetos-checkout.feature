Feature: Checkout de e-commerce (simulação de projeto)
  Como cliente de uma loja demo
  Quero finalizar uma compra
  Para validar o fluxo crítico de checkout

  Scenario: Compra completa com um produto
    Given que estou logada na loja demo
    When adiciono um produto ao carrinho e finalizo a compra
    Then devo ver a confirmação do pedido
