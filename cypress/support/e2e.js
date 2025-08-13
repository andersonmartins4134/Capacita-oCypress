beforeEach(() => {
  cy.intercept({ hostname: 'googleads.g.doubleclick.net' }, { statusCode: 204 });
  cy.intercept({ hostname: 'pagead2.googlesyndication.com' }, { statusCode: 204 });
  cy.intercept({ hostname: 'www.googletagmanager.com' }, { statusCode: 204 });
});