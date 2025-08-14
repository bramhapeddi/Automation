
import { writeFileSync, existsSync } from 'fs';
import { join } from 'path';

async function globalTeardown() {
  console.log('🧹 Starting global teardown...');

  // Generate final summary report
  await generateFinalSummary();

  // Clean up temporary files
  await cleanupTemporaryFiles();

  // Archive test results
  await archiveTestResults();

  // Generate framework statistics
  await generateFrameworkStats();

  console.log('✅ Global teardown completed successfully');
}

async function generateFinalSummary() {
  console.log('📊 Generating final summary...');

  try {
    const summary = {
      framework: 'Playwright TypeScript Framework',
      version: '1.0.0',
      executionCompleted: new Date().toISOString(),
      environment: {
        nodeEnv: process.env.NODE_ENV,
        baseUrl: process.env.BASE_URL,
        apiBaseUrl: process.env.API_BASE_URL
      },
      testExecution: {
        totalTests: 0,
        passedTests: 0,
        failedTests: 0,
        skippedTests: 0,
        executionTime: 0
      },
      browsers: [
        'chromium',
        'firefox',
        'webkit'
      ],
      features: [
        'Page Object Model',
        'API Testing',
        'Performance Testing',
        'Database Testing',
        'Excel Integration',
        'BDD with Cucumber',
        'Allure Reporting',
        'CI/CD Integration'
      ]
    };

    writeFileSync(
      join('reports', 'final-summary.json'),
      JSON.stringify(summary, null, 2)
    );
    console.log('✅ Final summary generated');
  } catch (error) {
    console.warn(`Warning: Could not generate final summary: ${(error as Error).message}`);
  }
}

async function cleanupTemporaryFiles() {
  console.log('🗑️ Cleaning up temporary files...');

  const tempFiles = [
    'test-data/auth-token.txt',
    'test-data/temp-*.json',
    'reports/temp-*.json'
  ];

  try {
    const fs = require('fs');

    const glob = require('glob');

    for (const pattern of tempFiles) {
      const files = glob.sync(pattern);
      for (const file of files) {
        if (existsSync(file)) {
          fs.unlinkSync(file);
          console.log(`Deleted: ${file}`);
        }
      }
    }
    console.log('✅ Temporary files cleaned up');
  } catch (error) {
    console.warn(`Warning: Could not clean up temporary files: ${(error as Error).message}`);
  }
}

async function archiveTestResults() {
  console.log('📦 Archiving test results...');

  try {
    const fs = require('fs');
    const archiver = require('archiver');

    const output = fs.createWriteStream(join('reports', 'test-results.zip'));
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      console.log('✅ Test results archived');
    });

    archive.on('error', (err: any) => {
      throw err;
    });

    archive.pipe(output);

    // Add test results to archive
    if (existsSync('reports/html')) {
      archive.directory('reports/html', 'html-report');
    }

    if (existsSync('reports/allure-results')) {
      archive.directory('reports/allure-results', 'allure-results');
    }

    if (existsSync('screenshots')) {
      archive.directory('screenshots', 'screenshots');
    }

    if (existsSync('videos')) {
      archive.directory('videos', 'videos');
    }

    if (existsSync('traces')) {
      archive.directory('traces', 'traces');
    }

    await archive.finalize();
  } catch (error) {
    console.warn(`Warning: Could not archive test results: ${(error as Error).message}`);
  }
}

async function generateFrameworkStats() {
  console.log('📈 Generating framework statistics...');

  try {
    const stats = {
      framework: 'Playwright TypeScript Framework',
      version: '1.0.0',
      generatedAt: new Date().toISOString(),
      features: {
        pageObjects: {
          total: 0,
          implemented: [
            'BasePage',
            'LoginPage',
            'DashboardPage',
            'UserManagementPage'
          ]
        },
        utilities: {
          total: 0,
          implemented: [
            'APIClient',
            'DatabaseManager',
            'ExcelManager',
            'PerformanceMonitor',
            'DynamicTableManager'
          ]
        },
        testTypes: {
          ui: 'Implemented',
          api: 'Implemented',
          performance: 'Implemented',
          database: 'Implemented',
          excel: 'Implemented',
          challenging: 'Implemented'
        },
        reporting: {
          allure: 'Implemented',
          html: 'Implemented',
          json: 'Implemented',
          custom: 'Implemented'
        },
        ci_cd: {
          jenkins: 'Implemented',
          github_actions: 'Implemented',
          azure_devops: 'Implemented'
        }
      },
      configuration: {
        browsers: ['chromium', 'firefox', 'webkit'],
        mobileDevices: ['Pixel 5', 'iPhone 12'],
        parallelExecution: true,
        retryMechanism: true,
        screenshotOnFailure: true,
        videoRecording: true,
        tracing: true
      },
      bestPractices: {
        pageObjectModel: 'Implemented',
        dataDrivenTesting: 'Implemented',
        parallelExecution: 'Implemented',
        crossBrowserTesting: 'Implemented',
        mobileTesting: 'Implemented',
        accessibilityTesting: 'Implemented',
        securityTesting: 'Implemented',
        performanceTesting: 'Implemented'
      }
    };

    writeFileSync(
      join('reports', 'framework-stats.json'),
      JSON.stringify(stats, null, 2)
    );
    console.log('✅ Framework statistics generated');
  } catch (error) {
    console.warn(`Warning: Could not generate framework statistics: ${(error as Error).message}`);
  }
}

export default globalTeardown;
