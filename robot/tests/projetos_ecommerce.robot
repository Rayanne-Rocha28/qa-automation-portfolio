*** Settings ***
Documentation    Simulação de projetos de e-commerce/varejo em site público demo (SauceDemo).
...              Inspirado nos tipos de fluxo dos projetos do LinkedIn; sem dados de clientes.
Library          SeleniumLibrary
Test Teardown    Close Browser

*** Variables ***
${URL}           https://www.saucedemo.com
${USER}          standard_user
${PASS}          secret_sauce

*** Test Cases ***
Catálogo e carrinho de varejo demo
    [Documentation]    Login, adiciona produto e confere badge do carrinho
    Open Browser    ${URL}    chrome
    Input Text    id=user-name    ${USER}
    Input Password    id=password    ${PASS}
    Click Button    id=login-button
    Page Should Contain    Products
    Click Button    id=add-to-cart-sauce-labs-backpack
    Element Text Should Be    class=shopping_cart_badge    1

Checkout demo completo
    [Documentation]    Fluxo crítico de compra até a confirmação
    Open Browser    ${URL}    chrome
    Input Text    id=user-name    ${USER}
    Input Password    id=password    ${PASS}
    Click Button    id=login-button
    Click Button    id=add-to-cart-sauce-labs-backpack
    Click Element    class=shopping_cart_link
    Click Button    id=checkout
    Input Text    id=first-name    Cliente
    Input Text    id=last-name    Demo
    Input Text    id=postal-code    00000-000
    Click Button    id=continue
    Page Should Contain    Checkout: Overview
    Click Button    id=finish
    Page Should Contain    Thank you for your order!
