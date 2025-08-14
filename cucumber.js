module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'src/support/**/*.ts',
      'step-definitions/**/*.ts'
    ],
    paths: [
      'features/**/*.feature'
    ],
    format: [
      'progress',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 0,
    retry: 1,
    retryTagFilter: '@retry',
    tags: 'not @ignore',
    worldParameters: {
      baseUrl: process.env.BASE_URL || 'http://localhost:3000'
    }
  }
};
