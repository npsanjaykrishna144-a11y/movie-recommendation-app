# Setup Instructions

## Project Overview
This is a Movie Recommendation App with three versions demonstrating progressive feature development:
- **v1**: Basic movie list display
- **v2**: Added filtering by genre and rating
- **v3**: Added sorting functionality

## Quick Start

### Local Development
1. Navigate to any version directory:
   ```bash
   cd v1  # or v2, v3
   ```
2. Open `index.html` in your browser

### Docker Setup
1. Build all Docker images:
   ```bash
   docker build -f docker/Dockerfile.v1 -t movie-app:v1 .
   docker build -f docker/Dockerfile.v2 -t movie-app:v2 .
   docker build -f docker/Dockerfile.v3 -t movie-app:v3 .
   ```

2. Run containers on different ports:
   ```bash
   docker run -d -p 3001:80 --name movie-app-v1 movie-app:v1
   docker run -d -p 3002:80 --name movie-app-v2 movie-app:v2
   docker run -d -p 3003:80 --name movie-app-v3 movie-app:v3
   ```

3. Access the apps:
   - v1: http://localhost:3001
   - v2: http://localhost:3002
   - v3: http://localhost:3003

### Kubernetes Deployment
1. Apply all deployments:
   ```bash
   kubectl apply -f k8s/
   ```

2. Check deployment status:
   ```bash
   kubectl get pods -l app=movie-app
   kubectl get services
   ```

### Jenkins Pipeline
1. Create a new pipeline job in Jenkins
2. Point it to your Git repository
3. The Jenkinsfile will automatically:
   - Build all three versions
   - Create Docker images
   - Deploy to Kubernetes

## Git Workflow

### Branch Strategy
```bash
# Main branch for production
git checkout main

# Feature branches for each version
git checkout -b feature/v1-basic-list
git checkout -b feature/v2-filtering
git checkout -b feature/v3-sorting

# Release branches
git checkout -b release/v1
git checkout -b release/v2
git checkout -b release/v3
```

### Commit Strategy
```bash
# Version 1 commits
git add v1/
git commit -m "feat(v1): implement basic movie list display"

# Version 2 commits
git add v2/
git commit -m "feat(v2): add filtering by genre and rating"

# Version 3 commits
git add v3/
git commit -m "feat(v3): add sorting functionality"

# Infrastructure commits
git add docker/ k8s/ Jenkinsfile
git commit -m "infra: add docker, kubernetes, and jenkins configurations"
```

## Project Structure
```
movie-recommendation-app/
├── v1/                     # Version 1 - Basic list
│   ├── index.html
│   ├── style.css
│   └── script.js
├── v2/                     # Version 2 - With filtering
│   ├── index.html
│   ├── style.css
│   └── script.js
├── v3/                     # Version 3 - With filtering & sorting
│   ├── index.html
│   ├── style.css
│   └── script.js
├── docker/                 # Docker configurations
│   ├── Dockerfile.v1
│   ├── Dockerfile.v2
│   └── Dockerfile.v3
├── k8s/                    # Kubernetes manifests
│   ├── deployment-v1.yaml
│   ├── deployment-v2.yaml
│   └── deployment-v3.yaml
├── Jenkinsfile            # Jenkins pipeline configuration
├── README.md              # Project documentation
├── SETUP.md               # Setup instructions
└── .gitignore             # Git ignore file
```

## Testing
Each version can be tested independently:
1. Open the respective version in browser
2. Test features specific to that version
3. Verify responsive design on different screen sizes

## Deployment URLs (After Kubernetes Setup)
- v1: http://movie-app-v1.local
- v2: http://movie-app-v2.local
- v3: http://movie-app-v3.local

## Troubleshooting
- If Docker builds fail, check file paths in Dockerfiles
- If Kubernetes deployments fail, check image names and kubeconfig
- If Jenkins pipeline fails, verify credentials and permissions
