# 🧪 Cypress Automation Framework with Allure Reporting

[![Cypress](https://img.shields.io/badge/Cypress-13.17.0-brightgreen)](https://www.cypress.io/)
[![Allure Report](https://img.shields.io/badge/Allure-Report-orange)](https://docs.qameta.io/allure/)
[![Node.js](https://img.shields.io/badge/Node.js-22.12.0-blue)](https://nodejs.org/)

Professional test automation framework for end-to-end testing with Cypress, featuring comprehensive reporting using Allure Report.

## 📋 Features

- ✅ **End-to-end testing** with Cypress 13
- 📊 **Beautiful reports** with Allure Report
- 🎨 **Visual regression testing** with image snapshots
- ⚡ **Performance testing** with Lighthouse & Pa11y
- 🏷️ **Test organization** by tags (smoke, regression, performance, visual)
- 🔧 **Custom commands** for reusable actions
- 📱 **Cross-browser testing** support
- 🚀 **CI/CD ready** with GitHub Actions
- 📈 **Test analytics** and historical trends

## 🏗️ Project Structure
```bash
automation-qa-cypress-allure/
├── cypress/
│ ├── e2e/
│ │ ├── 1-smoke/ # Smoke tests
│ │ │ └── smoke.cy.js
│ │ ├── 2-regression/ # Regression tests
│ │ │ ├── dashboard/
│ │ │ │ └── dashboard.cy.js
│ │ │ └── login/
│ │ │ └── login.cy.js
│ │ ├── 3-visual/ # Visual regression tests
│ │ │ └── visual.cy.js
│ │ └── 4-performance/ # Performance & accessibility tests
│ │ └── performance.cy.js
│ ├── fixtures/ # Test data
│ ├── screenshots/ # Automated screenshots
│ ├── support/ # Custom commands & support
│ │ ├── commands.js # Custom Cypress commands
│ │ └── e2e.js # Support file
│ └── videos/ # Test execution videos
├── allure-results/ # Allure raw results
├── allure-report/ # Allure HTML report
├── cypress.config.js # Cypress configuration
├── package.json # Dependencies & scripts
└── README.md # This file
```

👥 Author
Thayse Dias