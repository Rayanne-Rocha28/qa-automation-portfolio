*** Settings ***
Documentation    Cenários de login em linguagem legível (portfólio)
Library          SeleniumLibrary

*** Test Cases ***
Login válido
    [Documentation]    Usuário válido acessa a área de produtos
    Open Browser    https://www.saucedemo.com    chrome
    Input Text    id=user-name    standard_user
    Input Password    id=password    secret_sauce
    Click Button    id=login-button
    Page Should Contain    Products
    [Teardown]    Close Browser
