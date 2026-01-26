pipeline {
    agent any
    stages {
        stage('Clone Code') {
            steps {
                git 'https://github.com/username/devops-chat.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t devops-chat .'
            }
        }

        stage('Deploy Application') {
            steps {
                bat 'docker run -d -p 3000:3000 devops-chat'
            }
        }
    }
    post {
        success { echo "Deployment Successful!" }
        failure { echo "Deployment Failed!" }
    }
}
