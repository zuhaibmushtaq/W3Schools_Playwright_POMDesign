pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/zuhaibmubattaq/W3Schools_Automation_Playwright_JS'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                bat 'npm test'
            }
        }

        stage('Publibat Report') {
            steps {
                bat 'npx allure generate allure-results --clean -o allure-report'
                publibatHTML([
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
            mail to: 'zuhaibmubattaq@gmail.com',
                 subject: "Tests Failed: ${env.JOB_NAME}",
                 body: "Check: ${env.BUILD_URL}"
        }
    }
}