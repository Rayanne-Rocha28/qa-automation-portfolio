Feature: Login
  Como usuária da loja demo
  Quero acessar minha conta
  Para ver os produtos

  Scenario: Login válido
    Given que estou na página de login
    When informo credenciais válidas
    Then devo ver a lista de produtos

  Scenario: Login inválido
    Given que estou na página de login
    When informo uma senha incorreta
    Then devo ver uma mensagem de erro
