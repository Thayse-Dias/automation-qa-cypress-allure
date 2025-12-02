// cypress/e2e/login.cy.ts

describe('OrangeHRM Login Tests', { tags: ['@login', '@regression'] }, () => {
  beforeEach(() => {
    cy.visit('/web/index.php/auth/login');
    cy.get('input[name="username"]', { timeout: 10000 }).should('be.visible');
  });

  it('should login with valid credentials', { tags: ['@smoke'] }, () => {
    // Metadados Allure (pode colocar no it ou no describe)
    cy.allure()
      .epic('Autenticação')
      .feature('Login')
      .story('Login com sucesso')
      .severity('critical')
      .owner('QA Team')
      .issue('ORANGE-001')
      .tms('TC-LOGIN-01');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard');
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text')
      .should('contain', 'Dashboard');

    // Screenshot automático já vem com o plugin em caso de falha
    // Mas se quiser forçar um print bonito no relatório:
    cy.screenshot('dashboard-after-successful-login', { capture: 'fullPage' });
  });

  it('should show error with invalid credentials', () => {
    cy.allure()
      .feature('Login')
      .story('Falha no login')
      .severity('critical')
      .tag('@negative');

    cy.get('input[name="username"]').type('wronguser');
    cy.get('input[name="password"]').type('wrongpass');
    cy.get('button[type="submit"]').click();

    cy.get('.oxd-alert-content .oxd-text')
      .should('be.visible')
      .and('contain', 'Invalid credentials');

    cy.screenshot('login-error-invalid-credentials');
  });

  it('should validate required fields', () => {
    cy.allure()
      .feature('Login')
      .story('Validação de campos obrigatórios')
      .severity('normal');

    cy.get('button[type="submit"]').click();

    cy.get('.oxd-input-field-error-message')
      .should('have.length', 2)
      .and('contain', 'Required');

    cy.screenshot('login-required-fields-error');
  });
});