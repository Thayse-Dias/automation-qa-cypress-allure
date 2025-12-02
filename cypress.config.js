const { defineConfig } = require('cypress');
const allureWriter = require('@shelex/cypress-allure-plugin/writer');
const { lighthouse, prepareAudit } = require('@cypress-audit/lighthouse'); // Importe lighthouse também
const { pa11y } = require('@cypress-audit/pa11y');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://opensource-demo.orangehrmlive.com',
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}',
    supportFile: 'cypress/support/e2e.js',
    video: true,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    requestTimeout: 15000,
    responseTimeout: 30000,
    env: {
      username: 'Admin',
      password: 'admin123',
      allure: true,
      allureReuseAfterSpec: true,
      allureLogCypress: true,
      allureAttachRequests: true,
    },
    setupNodeEvents(on, config) {
      // Allure
      allureWriter(on, config);

      // Lighthouse
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome' || browser.name === 'electron') {
          prepareAudit(launchOptions);
        }
        return launchOptions;
      });

      // Registra as tarefas
      on('task', { 
        lighthouse: lighthouse(), // ← ADICIONE ESTA LINHA
        pa11y: pa11y(),
        log(message) {
          console.log(message);
          return null;
        }
      });

      return config;
    },
  },
});