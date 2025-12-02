// scripts/analyze-trend.js
const fs = require('fs');
const path = require('path');

function analyzeTrends() {
  const historyPath = path.join(__dirname, '../allure-report/history');
  
  if (!fs.existsSync(historyPath)) {
    console.log('❌ Nenhum histórico encontrado. Execute alguns testes primeiro.');
    return;
  }
  
  const historyFiles = fs.readdirSync(historyPath)
    .filter(file => file.endsWith('.json'))
    .map(file => {
      const content = fs.readFileSync(path.join(historyPath, file), 'utf8');
      return JSON.parse(content);
    });
  
  console.log('📊 ANÁLISE DE TENDÊNCIA DE DURAÇÃO');
  console.log('===================================\n');
  
  // Agrupa por nome do teste
  const tests = {};
  
  historyFiles.forEach((execution, index) => {
    if (execution.items) {
      execution.items.forEach(item => {
        if (!tests[item.name]) {
          tests[item.name] = [];
        }
        tests[item.name].push({
          execution: index + 1,
          duration: item.time.duration || 0,
          status: item.status
        });
      });
    }
  });
  
  // Exibe análise para cada teste
  Object.keys(tests).forEach(testName => {
    const durations = tests[testName].map(t => t.duration);
    const avgDuration = durations.reduce((a, b) => a + b, 0) / durations.length;
    const maxDuration = Math.max(...durations);
    const minDuration = Math.min(...durations);
    const trend = durations[durations.length - 1] > avgDuration ? '📈 Aumentando' : '📉 Diminuindo';
    
    console.log(`🧪 Teste: ${testName}`);
    console.log(`   📅 Execuções: ${durations.length}`);
    console.log(`   ⏱️  Média: ${avgDuration.toFixed(0)}ms`);
    console.log(`   🏆 Melhor: ${minDuration}ms`);
    console.log(`   ⚠️  Pior: ${maxDuration}ms`);
    console.log(`   📊 Tendência: ${trend}`);
    console.log(`   📋 Dados: ${durations.map(d => `${d}ms`).join(', ')}`);
    console.log('---');
  });
}

analyzeTrends();