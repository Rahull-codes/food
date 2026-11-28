pipeline{

    agent any

    triggers{
        pollSCM('H/2 * * * *')
    }

    environment {
        COMPOSE_FILE : "compose.yaml"
    }

    stages{

        stage('Clone Source'){
            steps{
                git branch : 'main',
                url='https://github.com/Rahull-codes/food.git'
            }
        }

        stage('Remove Old Dist and Build Frontend') {
            steps {
                sh '''
                    rm -rf frontend/dist

                    cd frontend
                    npm ci
                    npm run build
                    cd ..
                '''
            }
        }

        stage('Cleanup old Containers & Images'){
            steps{
                sh '''
                   docker compose -f $COMPOSE_FILE down --rmi all
                    '''
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                    docker compose -f $COMPOSE_FILE build
                '''
            }
        }

        stage('Docker Login') {

            environment {
                DOCKER_CREDS = credentials('DockerHubCreds')
            }

            steps {
                sh '''
                    echo "$DOCKER_CREDS_PSW" | docker login -u "$DOCKER_CREDS_USR" --password-stdin
                '''
            }
        }

        stage('Push Docker Images') {
            steps {
                sh '''
                    docker compose -f $COMPOSE_FILE push
                '''
            }
        }

        stage('Run Containers') {
            steps {
                sh '''
                    docker compose -f $COMPOSE_FILE up -d
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    docker compose -f $COMPOSE_FILE ps
                    curl -f http://localhost:8090
                '''
            }
        }

    }

     post {
        success {
            echo 'Pipeline executed successfully!'
        }

        failure {
            echo 'Pipeline failed!'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}