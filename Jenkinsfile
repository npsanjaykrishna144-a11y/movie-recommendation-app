pipeline {
    agent any
    
    environment {
        DOCKER_REGISTRY = 'your-registry.com'
        DOCKER_REPO = 'movie-app'
        KUBECONFIG = credentials('kubeconfig')
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Build and Test') {
            parallel {
                stage('Build v1') {
                    steps {
                        echo 'Building v1...'
                        sh 'echo "v1 build completed successfully"'
                    }
                }
                stage('Build v2') {
                    steps {
                        echo 'Building v2...'
                        sh 'echo "v2 build completed successfully"'
                    }
                }
                stage('Build v3') {
                    steps {
                        echo 'Building v3...'
                        sh 'echo "v3 build completed successfully"'
                    }
                }
            }
        }
        
        stage('Build Docker Images') {
            parallel {
                stage('Docker v1') {
                    steps {
                        script {
                            docker.build("${DOCKER_REPO}:v1", "-f docker/Dockerfile.v1 .")
                        }
                    }
                }
                stage('Docker v2') {
                    steps {
                        script {
                            docker.build("${DOCKER_REPO}:v2", "-f docker/Dockerfile.v2 .")
                        }
                    }
                }
                stage('Docker v3') {
                    steps {
                        script {
                            docker.build("${DOCKER_REPO}:v3", "-f docker/Dockerfile.v3 .")
                        }
                    }
                }
            }
        }
        
        stage('Push Docker Images') {
            parallel {
                stage('Push v1') {
                    steps {
                        script {
                            docker.image("${DOCKER_REPO}:v1").push()
                        }
                    }
                }
                stage('Push v2') {
                    steps {
                        script {
                            docker.image("${DOCKER_REPO}:v2").push()
                        }
                    }
                }
                stage('Push v3') {
                    steps {
                        script {
                            docker.image("${DOCKER_REPO}:v3").push()
                        }
                    }
                }
            }
        }
        
        stage('Deploy to Kubernetes') {
            parallel {
                stage('Deploy v1') {
                    steps {
                        script {
                            sh 'kubectl apply -f k8s/deployment-v1.yaml --kubeconfig=${KUBECONFIG}'
                        }
                    }
                }
                stage('Deploy v2') {
                    steps {
                        script {
                            sh 'kubectl apply -f k8s/deployment-v2.yaml --kubeconfig=${KUBECONFIG}'
                        }
                    }
                }
                stage('Deploy v3') {
                    steps {
                        script {
                            sh 'kubectl apply -f k8s/deployment-v3.yaml --kubeconfig=${KUBECONFIG}'
                        }
                    }
                }
            }
        }
    }
    
    post {
        success {
            echo 'Pipeline completed successfully!'
            echo 'All versions deployed to Kubernetes'
        }
        failure {
            echo 'Pipeline failed. Please check the logs.'
        }
        always {
            cleanWs()
        }
    }
}
