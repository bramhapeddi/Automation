# Playwright TypeScript Framework

A comprehensive, enterprise-grade test automation framework built with Playwright and TypeScript, featuring advanced testing capabilities, CI/CD integration, and robust reporting.

## 🚀 Features

### Core Framework
- **TypeScript Support**: Full TypeScript integration with strict type checking
- **Page Object Model**: Clean, maintainable page object architecture
- **Cross-Browser Testing**: Support for Chromium, Firefox, and WebKit
- **Mobile Testing**: Responsive testing on mobile devices
- **Parallel Execution**: Fast test execution with parallel processing

### Advanced Testing Capabilities
- **API Testing**: Comprehensive REST API testing with authentication
- **Database Testing**: Oracle database integration and validation
- **Excel Integration**: Data-driven testing with Excel files
- **Performance Testing**: Core Web Vitals and Lighthouse integration
- **Security Testing**: SQL injection and XSS vulnerability testing
- **Accessibility Testing**: WCAG compliance testing

### Reporting & Analytics
- **Allure Reports**: Beautiful, interactive test reports
- **HTML Reports**: Custom HTML reporting
- **JSON Reports**: Machine-readable test results
- **Performance Metrics**: Detailed performance analysis

### CI/CD Integration
- **Jenkins Pipeline**: Complete Jenkins CI/CD setup
- **GitHub Actions**: GitHub workflow integration
- **Azure DevOps**: Azure pipeline configuration

### BDD Support
- **Cucumber Integration**: Behavior-driven development with Gherkin
- **Feature Files**: Human-readable test specifications
- **Step Definitions**: Reusable test steps

## 📁 Project Structure

```
playwright-typescript-framework/
├── src/
│   ├── pages/                 # Page Object Models
│   │   ├── base/             # Base page classes
│   │   ├── auth/             # Authentication pages
│   │   ├── dashboard/        # Dashboard pages
│   │   └── admin/            # Admin pages
│   ├── utils/                # Utility classes
│   │   ├── api/              # API testing utilities
│   │   ├── database/         # Database utilities
│   │   ├── excel/            # Excel integration
│   │   ├── performance/      # Performance testing
│   │   └── table/            # Dynamic table utilities
│   ├── support/              # Test support files
│   ├── config/               # Configuration files
│   ├── types/                # TypeScript type definitions
│   ├── fixtures/             # Test fixtures
│   └── data/                 # Test data files
├── tests/
│   ├── ui/                   # UI tests
│   ├── api/                  # API tests
│   ├── performance/          # Performance tests
│   ├── database/             # Database tests
│   ├── excel/                # Excel tests
│   └── challenging/          # Complex scenarios
├── features/                 # Cucumber feature files
├── step-definitions/         # Cucumber step definitions
├── reports/                  # Test reports
├── screenshots/              # Test screenshots
├── videos/                   # Test recordings
└── traces/                   # Test traces
```

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd playwright-typescript-framework

# Install dependencies
npm install

# Install Playwright browsers
npm run install:browsers

# Build the project
npm run build
```

## 🧪 Running Tests

### Basic Test Execution
```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui
```

### Specific Test Suites
```bash
# Run UI tests only
npm run test:ui

# Run API tests only
npm run test:api

# Run performance tests
npm run test:performance

# Run database tests
npm run test:database

# Run Excel tests
npm run test:excel

# Run challenging scenarios
npm run test:challenging
```

### Test Filtering
```bash
# Run smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# Run tests in parallel
npm run test:parallel
```

### Browser-Specific Testing
```bash
# Run tests on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## 📊 Reports

### View Reports
```bash
# Open HTML report
npm run test:report

# Open Allure report
npm run test:allure

# Generate Allure report
npm run test:generate-allure
```

### Report Types
- **HTML Reports**: Located in `reports/html/`
- **Allure Reports**: Located in `reports/allure-results/`
- **JSON Reports**: Located in `reports/results.json`
- **Screenshots**: Located in `screenshots/`
- **Videos**: Located in `videos/`
- **Traces**: Located in `traces/`

## 🔧 Configuration

### Environment Variables
```bash
# Base URLs
BASE_URL=http://localhost:3000
API_BASE_URL=http://localhost:3000/api

# Database Configuration
ORACLE_HOST=localhost
ORACLE_PORT=1521
ORACLE_SERVICE=XE
ORACLE_USERNAME=system
ORACLE_PASSWORD=oracle

# Test Configuration
NODE_ENV=test
SETUP_AUTH=true
```

### Playwright Configuration
The framework uses multiple configuration files:
- `playwright.config.ts` - Main configuration
- `playwright.config.api.ts` - API-specific configuration
- `playwright.config.performance.ts` - Performance testing
- `playwright.config.database.ts` - Database testing
- `playwright.config.excel.ts` - Excel testing
- `playwright.config.challenging.ts` - Complex scenarios

## 📝 Writing Tests

### UI Test Example
```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/auth/LoginPage';

test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigateToLoginPage();
  await loginPage.login({
    username: 'testuser',
    password: 'TestPass123!'
  });
  
  await loginPage.assertLoginSuccessful();
});
```

### API Test Example
```typescript
import { test, expect } from '@playwright/test';
import { APIClient } from '@utils/api/APIClient';

test('should create user via API', async ({ request }) => {
  const apiClient = new APIClient('https://api.example.com');
  
  const response = await apiClient.post('/api/users', {
    username: 'testuser',
    email: 'test@example.com'
  });
  
  expect(response.status).toBe(201);
  expect(response.body).toHaveProperty('id');
});
```

### Performance Test Example
```typescript
import { test, expect } from '@playwright/test';
import { PerformanceMonitor } from '@utils/performance/CoreWebVitals';

test('should meet performance thresholds', async ({ page }) => {
  const monitor = new PerformanceMonitor(page);
  
  const metrics = await monitor.measureCoreWebVitals();
  
  expect(metrics.LCP).toBeLessThan(2500);
  expect(metrics.FID).toBeLessThan(100);
  expect(metrics.CLS).toBeLessThan(0.1);
});
```

## 🔄 CI/CD Integration

### Jenkins Pipeline
```groovy
pipeline {
    agent any
    
    stages {
        stage('Setup') {
            steps {
                sh 'npm install'
                sh 'npm run install:browsers'
            }
        }
        
        stage('Test') {
            parallel {
                stage('UI Tests') {
                    steps {
                        sh 'npm run test:ui'
                    }
                }
                stage('API Tests') {
                    steps {
                        sh 'npm run test:api'
                    }
                }
            }
        }
        
        stage('Report') {
            steps {
                sh 'npm run test:generate-allure'
                publishHTML([
                    allowMissing: false,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: 'reports/html',
                    reportFiles: 'index.html',
                    reportName: 'Playwright Report'
                ])
            }
        }
    }
}
```

### GitHub Actions
```yaml
name: Playwright Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: reports/
```

## 🧩 Page Object Model

### Base Page
```typescript
export abstract class BasePage {
  constructor(protected page: Page) {}
  
  protected byTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }
  
  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }
  
  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ 
      path: `screenshots/${name}.png`,
      fullPage: true 
    });
  }
}
```

### Specific Page
```typescript
export class LoginPage extends BasePage {
  private get usernameInput(): Locator {
    return this.byTestId('username-input');
  }
  
  async login(credentials: LoginCredentials): Promise<void> {
    await this.fill(this.usernameInput, credentials.username);
    await this.fill(this.passwordInput, credentials.password);
    await this.click(this.loginButton);
  }
}
```

## 📈 Performance Testing

### Core Web Vitals
```typescript
const metrics = await monitor.measureCoreWebVitals();
expect(metrics.LCP).toBeLessThan(2500); // Largest Contentful Paint
expect(metrics.FID).toBeLessThan(100);  // First Input Delay
expect(metrics.CLS).toBeLessThan(0.1);  // Cumulative Layout Shift
```

### Lighthouse Integration
```typescript
const lighthouse = new LighthousePerformance();
const scores = await lighthouse.runLighthouse(url);
expect(scores.performance).toBeGreaterThan(90);
```

## 🗄️ Database Testing

### Oracle Integration
```typescript
const dbManager = new OracleManager(config);
await dbManager.validateTableRowCount('USERS', expectedCount);
await dbManager.validateDataIntegrity('USERS', { username: 'testuser' });
```

## 📊 Excel Integration

### Data-Driven Testing
```typescript
const excelManager = new ExcelManager('test-data.xlsx');
const testData = await excelManager.readExcelFile({ sheetName: 'TestData' });

for (const data of testData) {
  await loginPage.login(data);
  await loginPage.assertLoginSuccessful();
}
```

## 🔒 Security Testing

### Vulnerability Testing
```typescript
const securityTest = await apiClient.securityTest('/api/users');
expect(securityTest.vulnerabilities).toHaveLength(0);
```

## ♿ Accessibility Testing

### WCAG Compliance
```typescript
await loginPage.checkLoginFormAccessibility();
await loginPage.assertAriaLabel(usernameInput, 'Username');
```

## 📱 Mobile Testing

### Responsive Testing
```typescript
await page.setViewportSize({ width: 375, height: 667 });
await loginPage.testMobileLogin(credentials);
```

## 🐛 Debugging

### Debug Mode
```bash
# Run tests in debug mode
npm run test:debug

# Use Playwright Inspector
npx playwright test --debug

# Generate traces
npx playwright test --trace on
```

### Common Debugging Commands
```bash
# Show report
npm run test:report

# Open traces
npx playwright show-trace traces/

# Code generation
npx playwright codegen http://localhost:3000
```

## 🧪 Test Data Management

### Test Data Structure
```json
{
  "users": [
    {
      "username": "testuser",
      "password": "TestPass123!",
      "email": "test@example.com",
      "role": "user"
    }
  ],
  "products": [
    {
      "name": "Test Product",
      "price": 99.99,
      "description": "Test description"
    }
  ]
}
```

## 📋 Best Practices

### Code Organization
- Use Page Object Model for UI tests
- Separate test data from test logic
- Implement proper error handling
- Use descriptive test names
- Group related tests in describe blocks

### Performance
- Run tests in parallel when possible
- Use appropriate timeouts
- Implement proper waiting strategies
- Optimize test data setup

### Maintenance
- Keep locators up to date
- Use data attributes for test selectors
- Implement proper logging
- Regular dependency updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review existing issues

## 🔄 Version History

- **v1.0.0**: Initial release with comprehensive framework
- **v1.1.0**: Added performance testing capabilities
- **v1.2.0**: Enhanced CI/CD integration
- **v1.3.0**: Added database and Excel integration

---

**Built with ❤️ using Playwright and TypeScript**
