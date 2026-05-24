pipeline {
    agent any

    stages {

        stage('Build') {
            steps {
                echo 'Installing dependencies...'
                sh 'npm install'
                echo 'Build complete!'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests...'
                sh 'npm test'
                echo 'Tests complete!'
            }
        }

        stage('Code Quality') {
            steps {
                echo 'Running code quality check...'
                sh 'npm run lint || true'
                echo 'Code quality check complete!'
            }
        }

        stage('Security') {
            steps {
                echo 'Running security audit...'
                sh 'npm audit --audit-level=high || true'
                echo 'Security scan complete!'
            }
        }

    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the logs above.'
        }
    }
}
