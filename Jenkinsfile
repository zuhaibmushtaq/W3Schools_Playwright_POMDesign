pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/zuhaibmushtaq/W3Schools_Automation_Playwright_JS'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Publish Report') {
            steps {
                sh 'npx allure generate allure-results --clean -o allure-report'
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
        failure {
            mail to: 'zuhaibmushtaq@gmail.com',
                 subject: "Tests Failed: ${env.JOB_NAME}",
                 body: "Check: ${env.BUILD_URL}"
        }
    }
}