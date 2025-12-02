// scripts/trend-collector.js
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configurações
const NUM_EXECUTIONS = 5; // Número de execuções para coletar dados
const DELAY_BETWEEN_RUNS = 2000; // Delay entre execuções em ms

async function collectTrendData() {
  console.log('🚀 Iniciando coleta de dados para análise de tendência...');
  
  for (let i = 0; i < NUM_EXECUTIONS; i++) {
    console.log(`\n📊 Execução ${i + 1} de ${NUM_EXECUTIONS}`);
    
    try {
      // Executa os testes
      execSync('npm run test:run', { stdio: 'inherit' });
      
      // Gera relatório mantendo histórico
      if (fs.existsSync(path.join(__dirname, '../allure-report/history'))) {
        execSync('xcopy /E /I allure-report\\history allure-results\\history', { stdio: 'inherit' });
      }
      
      execSync('npx allure generate allure-results --clean -o allure-report', { stdio: 'inherit' });
      
      console.log(`✅ Execução ${i + 1} completada`);
      
      // Aguarda antes da próxima execução (se não for a última)
      if (i < NUM_EXECUTIONS - 1) {
        console.log(`⏳ Aguardando ${DELAY_BETWEEN_RUNS/1000} segundos...`);
        await new Promise(resolve => setTimeout(resolve, DELAY_BETWEEN_RUNS));
      }
      
    } catch (error) {
      console.error(`❌ Erro na execução ${i + 1}:`, error.message);
    }
  }
  
  console.log('\n🎉 Coleta de dados de tendência finalizada!');
  console.log('📈 Para visualizar a tendência, execute: npm run allure:open');
}

collectTrendData();