### Contexto rápido
Projeto de testes E2E usando Cypress + Allure. Testes estão em `cypress/e2e/**/*.cy.{js,ts}` e a configuração do Cypress fica em `cypress.config.js`.

### Arquitetura / onde olhar primeiro
- Test files: `cypress/e2e/` — exemplos e tags (ex.: `login.cy.js` usa `cy.allure()` para metadados)
- Support: `cypress/support/e2e.js` (importa `commands.js` e integra o plugin `@shelex/cypress-allure-plugin`)
- Config: `cypress.config.js` — baseUrl, timeouts, `env` defaults (username/password) e `setupNodeEvents` onde o Allure é registrado.
- Scripts auxiliares: `scripts/` contém utilitários (ex.: `analyze-trend.js`, `trend-collector.js`) que processam resultados do Allure.

### Comandos importantes (exe & debug)
- Instalação: `npm install`
- Abrir Cypress interativo: `npm run cy:open`  (alias: `npx cypress open`)
- Rodar headless: `npm run test` (equivale a `cypress run`)
- Rodar em Chrome (headless): `npm run test:chrome`
- Gerar relatório Allure (limpo): `npm run allure:report`  — antes de gerar limpe com `npm run allure:clear`.
- Fluxo Allure completo: `npm run test:allure` (clear → run → generate → open)

Nota: o script `scripts/trend-collector.js` chama `npm run test:run` — esse script não existe em `package.json` (use `npm run test` ou `npm run cy:run` se adicionar um alias). Tome cuidado ao modificar/utilizar esse utilitário.

### Padrões e convenções observáveis
- Metadados do Allure são aplicados inline nos testes via `cy.allure().epic(...).feature(...).story(...).severity(...);` — preserve esse estilo quando adicionar cobertura de rastreabilidade (owner, tms, issue).
- Screenshots: o plugin já anexa screenshots em falhas; os testes também forçam `cy.screenshot('nome')` para capturas controladas.
- Tags: testes usam a propriedade `tags` em `describe`/`it` (ex.: `tags: ['@login', '@regression']`). Use tags para filtrar execuções.
- Spec pattern: mantenha os testes terminando em `.cy.js` ou `.cy.ts` para serem descobertos automaticamente.

### Integrações e pontos sensíveis
- Allure: configurado via `@shelex/cypress-allure-plugin` em `setupNodeEvents`. O `env.allure` no `cypress.config.js` liga recursos extra (logs de comandos, anexos de requests/responses).
- OS-specific: `scripts/trend-collector.js` e `package.json` têm comandos Windows (`xcopy`) e cross-platform helpers (`rm -rf || rd ...`). Tenha atenção ao editar — preserve compatibilidade ou documente a plataforma alvo.

### Boas práticas específicas para este repositório
- Ao adicionar testes novos: siga `specPattern`, inclua `cy.allure()` metadata se o teste precisa de rastreabilidade, e nomeie screenshots com contexto (ex: `dashboard-after-successful-login`).
- Ao alterar scripts em `scripts/*`: verifique que `package.json` contenha os scripts referenciados (p.ex. `test:run`) e cuide de comandos OS-dependent.

### Se não tiver certeza — comece por aqui
1. Rode `npm install` e `npm run cy:open` para reproduzir localmente.
2. Se quiser executar relatorios Allure localmente: `npm run test:allure`.
3. Ao editar `scripts/trend-collector.js`, atualize os scripts do npm ou adapte os comandos para `cross-platform`.

---
Se algo aqui parecer incompleto ou se você preferir instruções em inglês, me diga quais trechos quer detalhar — eu ajusto o arquivo rapidamente.
