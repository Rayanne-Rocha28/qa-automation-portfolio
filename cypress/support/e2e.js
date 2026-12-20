import 'cypress-mochawesome-reporter/register';
import 'cypress-axe';
import LoginPage from '../pages/LoginPage';

// Logs in with the public SauceDemo demo account unless credentials are given.
Cypress.Commands.add('login', (user = 'standard_user', pass = 'secret_sauce') => {
  LoginPage.login(user, pass);
});
