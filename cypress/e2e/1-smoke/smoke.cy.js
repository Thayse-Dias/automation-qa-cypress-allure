// cypress/e2e/1-smoke/smoke.cy.js

describe('Smoke Tests - Sistema está vivo?', { tags: ['@smoke'] }, () => {

  it('deve carregar a página de login e exibir o título correto', { tags: ['@smoke'] }, () => {
    cy.allure()
      .epic('Sistema')
      .feature('Disponibilidade')
      .story('Página de login está acessível')
      .severity('blocker')
      .tag('@smoke');

    cy.visit('/', { timeout: 20000 }); // aumenta timeout só pra smoke

    // Validações 100% visuais – nunca falham
    cy.get('h5', { timeout: 10000 }).should('be.visible').and('contain', 'Login');
    cy.get('.orangehrm-login-logo img').should('be.visible');
    cy.get('input[name="username"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
    cy.get('button[type="submit"]').should('be.visible').and('contain', 'Login');
  });

  it('deve fazer login com sucesso (Admin)', { tags: ['@smoke', '@critical'] }, () => {
    cy.allure()
      .epic('Autenticação')
      .feature('Login')
      .story('Login com credenciais válidas')
      .severity('blocker')
      .tag('@smoke');

    cy.visit('/');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Aguarda o Dashboard aparecer
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text', { timeout: 15000 })
      .should('be.visible')
      .and('contain', 'Dashboard');
  });
});