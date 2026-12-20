import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('Login', () => {
  it('logs in with valid credentials', () => {
    cy.fixture('users').then(({ valid }) => {
      LoginPage.login(valid.username, valid.password);
    });
    cy.url().should('include', '/inventory.html');
    InventoryPage.title().should('have.text', 'Products');
  });

  it('shows error with invalid credentials', () => {
    cy.fixture('users').then(({ invalid }) => {
      LoginPage.login(invalid.username, invalid.password);
    });
    LoginPage.error().should('be.visible').and('contain.text', 'Username and password do not match');
  });

  it('blocks a locked-out user', () => {
    cy.fixture('users').then(({ lockedOut }) => {
      LoginPage.login(lockedOut.username, lockedOut.password);
    });
    LoginPage.error().should('be.visible').and('contain.text', 'locked out');
  });
});
