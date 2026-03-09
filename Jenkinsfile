pipeline {
    agent any

    stages {

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
                bat 'npx playwright install --with-deps'
            }
        }

        stage('Run Tests') {
            steps {
                bat 'npm test'
            }
        }

        stage('Publish Report') {
            steps {
                bat 'npx allure generate allure-results --clean -o allure-report'
                publishHTML([
                    allowMissing: false,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: 'allure-report',
                    reportFiles: 'index.html',
                    reportName: 'W3Schools Test Report'
                ])
            }
        }

    }

    post {
        success {
            echo 'All tests passed! Report published.'
        }
        failure {
            echo 'Build failed! Check the console output.'
        }
    }
}