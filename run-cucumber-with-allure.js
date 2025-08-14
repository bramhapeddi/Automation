const { execSync } = require('child_process');
const path = require('path');

// Run Cucumber with Allure reporter
const cucumberCommand = `npx cucumber-js --tags @login --format allure-cucumberjs:reports/allure-results`;

try {
  console.log('Running Cucumber tests with Allure reporting...');
  execSync(cucumberCommand, { stdio: 'inherit' });
  
  console.log('Generating Allure report...');
  execSync('npx allure generate reports/allure-results --clean', { stdio: 'inherit' });
  
  console.log('Opening Allure report...');
  execSync('npx allure open reports/allure-report', { stdio: 'inherit' });
} catch (error) {
  console.error('Error running tests:', error.message);
}

