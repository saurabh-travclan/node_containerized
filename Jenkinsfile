pipeline {
    agent any

    stages {
        stage('Checkout Info') {
            steps {
                echo "Branch: ${env.BRANCH_NAME}"
            }
        }

        stage('Build') {
            steps {
                echo 'Build stage running'
            }
        }
    }
}
   
