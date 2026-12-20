import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPage from '../../pages/LoginPage';

Given('que estou na página de login', () => { LoginPage.visit(); });
When('informo credenciais válidas', () => { LoginPage.fillAndSubmit('standard_user', 'secret_sauce'); });
When('informo uma senha incorreta', () => { LoginPage.fillAndSubmit('standard_user', 'wrong_password'); });
Then('devo ver a lista de produtos', () => {
  cy.url().should('include', '/inventory.html');
  cy.get('.title').should('have.text', 'Products');
});
Then('devo ver uma mensagem de erro', () => {
  cy.get('[data-test="error"]').should('be.visible');
});
