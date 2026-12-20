// Accessibility smoke check with axe-core.
// The demo site is third-party, so violations are logged (skipFailures)
// instead of failing CI for issues outside our control; the report in the
// Cypress log / Mochawesome artifact is the deliverable. On a product we
// own, drop skipFailures and gate on serious/critical impacts.
describe('Accessibility (advisory)', () => {
  it('scans the login page', () => {
    cy.visit('/');
    cy.injectAxe();
    cy.checkA11y(null, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } }, (violations) => {
      violations.forEach((v) => cy.log(`A11Y ${v.impact}: ${v.id} (${v.nodes.length} nodes)`));
    }, true);
  });

  it('scans the products page after login', () => {
    cy.login();
    cy.injectAxe();
    cy.checkA11y(null, { includedImpacts: ['serious', 'critical'] }, (violations) => {
      violations.forEach((v) => cy.log(`A11Y ${v.impact}: ${v.id} (${v.nodes.length} nodes)`));
    }, true);
  });
});
