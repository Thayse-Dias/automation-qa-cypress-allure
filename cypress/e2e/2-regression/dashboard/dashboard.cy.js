describe('Regressão :: Dashboard', { tags: ['@regression', '@dashboard'] }, () => {

  beforeEach(() => {
    cy.loginAsAdmin();
  });

  it('deve exibir os widgets principais do Dashboard', () => {
    cy.allure()
      .epic('Dashboard')
      .feature('Visão Geral')
      .story('Widgets principais estão visíveis')
      .severity('critical');

    // Widgets principais
    cy.contains('Time at Work').should('be.visible');
    cy.contains('My Actions').should('be.visible');
    cy.contains('Quick Launch').should('be.visible');
    cy.contains('Buzz Latest Posts').should('be.visible');
    cy.contains('Employees on Leave Today').should('be.visible');
    cy.contains('Employee Distribution by Sub Unit').should('be.visible');
    cy.contains('Employee Distribution by Location').should('be.visible');
  });

  it('deve permitir navegar pelos Quick Launch buttons', () => {
    cy.allure()
      .epic('Dashboard')
      .feature('Quick Launch')
      .story('Botões de atalho funcionam')
      .severity('blocker');

    const quickLinks = [
      { text: 'Assign Leave', url: 'assignLeave' },
      { text: 'Leave List', url: 'viewLeaveList' },
      { text: 'Timesheets', url: 'viewEmployeeTimesheet' },
    ];

    quickLinks.forEach(({ text, url }) => {
      cy.contains('.oxd-grid-item', text)
        .should('be.visible')
        .click();

      cy.url().should('include', url);
      cy.go('back');
      cy.wait(500); // estabilidade visual
    });
  });

  it('gráfico de Employee Distribution by Sub Unit deve estar visível', () => {
    cy.allure()
      .epic('Dashboard')
      .feature('Gráficos')
      .story('Gráfico de distribuição por unidade')
      .severity('normal');

    cy.get('canvas') // o gráfico é um <canvas>
      .should('be.visible')
      .and(($canvas) => {
        expect($canvas[0].width).to.be.greaterThan(100);
        expect($canvas[0].height).to.be.greaterThan(100);
      });
  });
});