pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Test') {
            steps {
                bat 'echo No automated tests configured yet'
            }
        }

        stage('Deploy (Simulation)') {
            steps {
                bat 'echo Deploying build to staging environment...'
                bat 'if exist staging rmdir /s /q staging'
                bat 'mkdir staging'
                bat 'xcopy dist staging /E /I /Y'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Please review logs.'
        }
    }
}
