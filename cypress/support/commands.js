// ===================================================================
// LOGIN PERFEITO – NUNCA MAIS VAI QUEBRAR (2025+)
// ===================================================================
Cypress.Commands.add('loginAsAdmin', () => {
  // Sempre começa do zero indo para a home
  cy.visit('/web/index.php/auth/login');

  // Verifica se já está logado (evita login duplicado)
  cy.get('body').then(($body) => {
    if ($body.find('.oxd-topbar-header-breadcrumb').length > 0) {
      // Já está logado → sai fora
      return;
    }

    // Não está logado → faz login
    // Versão atual do OrangeHRM usa classes específicas
    cy.get('.oxd-form').within(() => {
      cy.get('input[name="username"]')
        .should('be.visible')
        .type('Admin');
      
      cy.get('input[name="password"]')
        .should('be.visible')
        .type('admin123');
      
      cy.get('button[type="submit"]')
        .should('be.visible')
        .click();
    });

    // Aguarda o Dashboard aparecer (garantia 100%)
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text', { timeout: 15000 })
      .should('contain', 'Dashboard');
  });
});

// ===================================================================
// LOGIN PARAMETRIZADO (para testes de erro)
// ===================================================================
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/web/index.php/auth/login');
  cy.get('.oxd-form').within(() => {
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();
  });
});

// ===================================================================
// OUTROS COMANDOS (mantidos)
// ===================================================================
Cypress.Commands.add('lighthouseAudit', (thresholds = {}, options = {}) => {
  cy.task('lighthouse', { thresholds, options }, { log: false });
});

Cypress.Commands.add('pa11yAudit', (options = {}) => {
  cy.task('pa11y', options);
});

Cypress.Commands.add('toastShouldContain', (text) => {
  cy.get('.oxd-toast', { timeout: 10000 })
    .should('contain.text', text);
});

// Comando para limpar cookies e localStorage
Cypress.Commands.add('clearSession', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
});