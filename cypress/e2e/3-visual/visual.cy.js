// cypress/e2e/3-visual/visual.cy.js

describe('Visual Regression Testing', { tags: ['@visual'] }, () => {

  beforeEach(() => {
    cy.loginAsAdmin();
  });

  const pages = [
    { name: 'Dashboard - Layout Completo',      url: '/dashboard' },
    { name: 'PIM - Lista de Funcionários',     url: '/pim/viewEmployeeList' },
    { name: 'Leave - Solicitar Férias',        url: '/leave/viewLeaveList' },
    { name: 'Time - Timesheet',                url: '/time/viewEmployeeTimesheet' },
    { name: 'Recruitment - Vagas',             url: '/recruitment/viewCandidates' },
  ];

  pages.forEach(({ name, url }) => {
    it(`deve manter o layout - ${name}`, () => {
      cy.allure()
        .epic('Visual')
        .feature('Regression')
        .story(name)
        .severity('critical')
        .tag('@visual');

      cy.visit(url);

      // Esconde elementos dinâmicos (data, hora, notificações)
      cy.get('[class*="oxd-topbar"]').invoke('css', 'visibility', 'hidden');
      cy.get('.oxd-userdropdown-name').invoke('text', 'Usuário Teste');

      cy.matchImageSnapshot(name.replace(/[^a-zA-Z0-9]/g, '-'), {
        failureThreshold: 0.005,
        failureThresholdType: 'percent',
        capture: 'viewport',
      });
    });
  });
});