const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Create a simple test result for Allure
const allureResultsDir = 'reports/allure-results';
const testResult = {
  name: 'Login Test',
  status: 'passed',
  statusDetails: {
    known: false,
    muted: false,
    flaky: false,
    message: '',
    trace: ''
  },
  stage: 'finished',
  description: 'Test login functionality',
  descriptionHtml: '<p>Test login functionality</p>',
  fullName: 'Login Test',
  labels: [
    { name: 'suite', value: 'Login' },
    { name: 'testClass', value: 'LoginTest' },
    { name: 'testMethod', value: 'testLogin' }
  ],
  links: [],
  parameters: [],
  start: Date.now() - 5000,
  stop: Date.now(),
  steps: [
    {
      name: 'Navigate to login page',
      status: 'passed',
      stage: 'finished',
      start: Date.now() - 4000,
      stop: Date.now() - 3000
    },
    {
      name: 'Enter credentials',
      status: 'passed',
      stage: 'finished',
      start: Date.now() - 3000,
      stop: Date.now() - 2000
    },
    {
      name: 'Click login button',
      status: 'passed',
      stage: 'finished',
      start: Date.now() - 2000,
      stop: Date.now() - 1000
    }
  ],
  attachments: []
};

// Ensure directory exists
if (!fs.existsSync(allureResultsDir)) {
  fs.mkdirSync(allureResultsDir, { recursive: true });
}

// Write test result
const resultFile = path.join(allureResultsDir, `${Date.now()}-result.json`);
fs.writeFileSync(resultFile, JSON.stringify(testResult));

console.log('Allure test result created:', resultFile);

// Generate Allure report
try {
  console.log('Generating Allure report...');
  execSync('npx allure generate reports/allure-results --clean', { stdio: 'inherit' });
  
  console.log('Opening Allure report...');
  execSync('npx allure open reports/allure-report', { stdio: 'inherit' });
} catch (error) {
  console.error('Error generating report:', error.message);
}

