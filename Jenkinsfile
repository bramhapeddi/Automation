pipeline {
    agent any
    
    environment {
        NODE_VERSION = '18'
        NPM_CACHE = '/tmp/npm-cache'
        PLAYWRIGHT_BROWSERS_PATH = '/tmp/playwright-browsers'
        TEST_RESULTS_DIR = 'reports'
        ALLURE_RESULTS_DIR = 'reports/allure-results'
        HTML_REPORT_DIR = 'reports/html'
    }
    
    tools {
        nodejs 'NodeJS 18'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Setup') {
            steps {
                script {
                    echo 'Setting up Node.js environment...'
                    sh 'node --version'
                    sh 'npm --version'
                    
                    echo 'Installing dependencies...'
                    sh 'npm ci'
                    
                    echo 'Installing Playwright browsers...'
                    sh 'npx playwright install --with-deps'
                    
                    echo 'Building project...'
                    sh 'npm run build'
                }
            }
        }
        
        stage('Lint and Type Check') {
            steps {
                script {
                    echo 'Running ESLint...'
                    sh 'npm run lint'
                    
                    echo 'Running TypeScript type check...'
                    sh 'npm run type-check'
                }
            }
        }
        
        stage('Test Execution') {
            parallel {
                stage('UI Tests') {
                    steps {
                        script {
                            echo 'Running UI tests...'
                            sh 'npm run test:ui'
                        }
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'reports/html',
                                reportFiles: 'index.html',
                                reportName: 'UI Test Report'
                            ])
                        }
                    }
                }
                
                stage('API Tests') {
                    steps {
                        script {
                            echo 'Running API tests...'
                            sh 'npm run test:api'
                        }
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'reports/html',
                                reportFiles: 'index.html',
                                reportName: 'API Test Report'
                            ])
                        }
                    }
                }
                
                stage('Performance Tests') {
                    steps {
                        script {
                            echo 'Running performance tests...'
                            sh 'npm run test:performance'
                        }
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'reports/html',
                                reportFiles: 'index.html',
                                reportName: 'Performance Test Report'
                            ])
                        }
                    }
                }
                
                stage('Database Tests') {
                    steps {
                        script {
                            echo 'Running database tests...'
                            sh 'npm run test:database'
                        }
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'reports/html',
                                reportFiles: 'index.html',
                                reportName: 'Database Test Report'
                            ])
                        }
                    }
                }
                
                stage('Excel Tests') {
                    steps {
                        script {
                            echo 'Running Excel tests...'
                            sh 'npm run test:excel'
                        }
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'reports/html',
                                reportFiles: 'index.html',
                                reportName: 'Excel Test Report'
                            ])
                        }
                    }
                }
                
                stage('Challenging Scenarios') {
                    steps {
                        script {
                            echo 'Running challenging scenario tests...'
                            sh 'npm run test:challenging'
                        }
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'reports/html',
                                reportFiles: 'index.html',
                                reportName: 'Challenging Scenarios Report'
                            ])
                        }
                    }
                }
            }
        }
        
        stage('Generate Reports') {
            steps {
                script {
                    echo 'Generating Allure reports...'
                    sh 'npm run test:generate-allure'
                    
                    echo 'Generating final summary...'
                    sh 'npm run test:report'
                }
            }
        }
        
        stage('Archive Results') {
            steps {
                script {
                    echo 'Archiving test results...'
                    
                    // Archive screenshots
                    archiveArtifacts artifacts: 'screenshots/**/*', allowEmptyArchive: true
                    
                    // Archive videos
                    archiveArtifacts artifacts: 'videos/**/*', allowEmptyArchive: true
                    
                    // Archive traces
                    archiveArtifacts artifacts: 'traces/**/*', allowEmptyArchive: true
                    
                    // Archive reports
                    archiveArtifacts artifacts: 'reports/**/*', allowEmptyArchive: true
                    
                    // Archive test data
                    archiveArtifacts artifacts: 'test-data/**/*', allowEmptyArchive: true
                }
            }
        }
        
        stage('Publish Allure Report') {
            steps {
                script {
                    echo 'Publishing Allure report...'
                    
                    allure([
                        includeProperties: false,
                        jdk: '',
                        properties: [
                            allure.properties.path: 'reports/allure-results'
                        ]
                    ])
                }
            }
        }
        
        stage('Performance Analysis') {
            when {
                expression { currentBuild.result == 'SUCCESS' || currentBuild.result == 'UNSTABLE' }
            }
            steps {
                script {
                    echo 'Analyzing performance metrics...'
                    
                    // Check if performance reports exist
                    if (fileExists('reports/performance-results.json')) {
                        def performanceData = readJSON file: 'reports/performance-results.json'
                        
                        // Analyze performance metrics
                        def avgResponseTime = performanceData.averageResponseTime ?: 0
                        def successRate = performanceData.successRate ?: 0
                        
                        echo "Average Response Time: ${avgResponseTime}ms"
                        echo "Success Rate: ${successRate}%"
                        
                        // Set performance thresholds
                        if (avgResponseTime > 2000) {
                            echo 'WARNING: Average response time exceeds 2 seconds'
                        }
                        
                        if (successRate < 95) {
                            echo 'WARNING: Success rate below 95%'
                        }
                    }
                }
            }
        }
        
        stage('Security Analysis') {
            when {
                expression { currentBuild.result == 'SUCCESS' || currentBuild.result == 'UNSTABLE' }
            }
            steps {
                script {
                    echo 'Analyzing security test results...'
                    
                    // Check if security reports exist
                    if (fileExists('reports/security-results.json')) {
                        def securityData = readJSON file: 'reports/security-results.json'
                        
                        def vulnerabilities = securityData.vulnerabilities ?: []
                        def recommendations = securityData.recommendations ?: []
                        
                        echo "Found ${vulnerabilities.size()} vulnerabilities"
                        echo "Generated ${recommendations.size()} recommendations"
                        
                        if (vulnerabilities.size() > 0) {
                            echo 'WARNING: Security vulnerabilities detected!'
                            currentBuild.result = 'UNSTABLE'
                        }
                    }
                }
            }
        }
        
        stage('Quality Gates') {
            steps {
                script {
                    echo 'Running quality gates...'
                    
                    // Check test results
                    def testResults = readJSON file: 'reports/results.json'
                    def totalTests = testResults.totalTests ?: 0
                    def passedTests = testResults.passedTests ?: 0
                    def failedTests = testResults.failedTests ?: 0
                    
                    def passRate = totalTests > 0 ? (passedTests / totalTests) * 100 : 0
                    
                    echo "Total Tests: ${totalTests}"
                    echo "Passed Tests: ${passedTests}"
                    echo "Failed Tests: ${failedTests}"
                    echo "Pass Rate: ${passRate}%"
                    
                    // Quality gate: Pass rate should be >= 90%
                    if (passRate < 90) {
                        error "Quality gate failed: Pass rate ${passRate}% is below 90% threshold"
                    }
                    
                    // Quality gate: No critical failures
                    if (failedTests > 10) {
                        error "Quality gate failed: Too many failed tests (${failedTests})"
                    }
                }
            }
        }
    }
    
    post {
        always {
            script {
                echo 'Cleaning up workspace...'
                
                // Clean up temporary files
                sh 'npm run clean'
                
                // Clean up npm cache
                sh 'npm cache clean --force'
                
                echo 'Pipeline execution completed'
            }
        }
        
        success {
            script {
                echo 'Pipeline completed successfully!'
                
                // Send success notification
                emailext (
                    subject: "Playwright Tests PASSED - Build #${env.BUILD_NUMBER}",
                    body: """
                        <h2>Playwright Test Results</h2>
                        <p><strong>Build:</strong> ${env.BUILD_NUMBER}</p>
                        <p><strong>Status:</strong> SUCCESS</p>
                        <p><strong>Duration:</strong> ${currentBuild.durationString}</p>
                        <p><strong>Console:</strong> <a href="${env.BUILD_URL}console">View Console</a></p>
                        <p><strong>Reports:</strong> <a href="${env.BUILD_URL}allure/">Allure Report</a></p>
                    """,
                    recipientProviders: [[$class: 'DevelopersRecipientProvider']]
                )
            }
        }
        
        failure {
            script {
                echo 'Pipeline failed!'
                
                // Send failure notification
                emailext (
                    subject: "Playwright Tests FAILED - Build #${env.BUILD_NUMBER}",
                    body: """
                        <h2>Playwright Test Results</h2>
                        <p><strong>Build:</strong> ${env.BUILD_NUMBER}</p>
                        <p><strong>Status:</strong> FAILED</p>
                        <p><strong>Duration:</strong> ${currentBuild.durationString}</p>
                        <p><strong>Console:</strong> <a href="${env.BUILD_URL}console">View Console</a></p>
                        <p><strong>Reports:</strong> <a href="${env.BUILD_URL}allure/">Allure Report</a></p>
                    """,
                    recipientProviders: [[$class: 'DevelopersRecipientProvider']]
                )
            }
        }
        
        unstable {
            script {
                echo 'Pipeline unstable!'
                
                // Send unstable notification
                emailext (
                    subject: "Playwright Tests UNSTABLE - Build #${env.BUILD_NUMBER}",
                    body: """
                        <h2>Playwright Test Results</h2>
                        <p><strong>Build:</strong> ${env.BUILD_NUMBER}</p>
                        <p><strong>Status:</strong> UNSTABLE</p>
                        <p><strong>Duration:</strong> ${currentBuild.durationString}</p>
                        <p><strong>Console:</strong> <a href="${env.BUILD_URL}console">View Console</a></p>
                        <p><strong>Reports:</strong> <a href="${env.BUILD_URL}allure/">Allure Report</a></p>
                    """,
                    recipientProviders: [[$class: 'DevelopersRecipientProvider']]
                )
            }
        }
    }
    
    options {
        timeout(time: 2, unit: 'HOURS')
        timestamps()
        ansiColor('xterm')
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
}
