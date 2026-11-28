pipeline{

    agent any

    triggers{
        pollSCM('H/2 * * * *')
    }

    environment {
        DB_IMAGE = "raahhull/food-db"
        BE_IMAGE = "raahhull/food-be"
        FE_IMAGE = "raahhull/food-fe"

        DB_CONTAINER = "mern-db-c"
        BE_CONTAINER = "mern-be-c"
        FE_CONTAINER = "mern-fe-c"
    }

    stages{

        stage('Clone Source'){
            steps{
                git branch : 'main',
                url='https://'
            }
        }
    }
}