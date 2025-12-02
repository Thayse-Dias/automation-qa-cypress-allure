// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';
import '@shelex/cypress-allure-plugin';

// ← VISUAL REGRESSION: adiciona o comando matchImageSnapshot
import { addMatchImageSnapshotCommand } from '@simonsmith/cypress-image-snapshot/command';

addMatchImageSnapshotCommand({
  failureThreshold: 0.01,           // 1% de diferença já falha
  failureThresholdType: 'percent',
  customDiffConfig: { threshold: 0.1 },
  capture: 'viewport',              // 'fullPage' para página inteira
  blackout: ['.oxd-userdropdown-name'], // esconde nome do usuário que muda
});

// Opcional: configura thresholds globais
Cypress.env('lighthouse', {
  performance: 85,
  accessibility: 90,
  'best-practices': 90,
  seo: 85,
  pwa: 50,
});

