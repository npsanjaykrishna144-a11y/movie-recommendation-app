# Movie Recommendation App

A simple movie recommendation system built with HTML, CSS, and JavaScript.

## Versions

- **v1**: Basic movie list display
- **v2**: Add filtering by genre and rating
- **v3**: Add sorting functionality

## Features

- Display list of movies with title, genre, and rating
- Filter movies by genre and minimum rating
- Sort movies by name or rating

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Docker
- Kubernetes
- Jenkins

## Project Structure

```
movie-recommendation-app/
├── v1/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── v2/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── v3/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── docker/
│   ├── Dockerfile.v1
│   ├── Dockerfile.v2
│   └── Dockerfile.v3
├── k8s/
│   ├── deployment-v1.yaml
│   ├── deployment-v2.yaml
│   └── deployment-v3.yaml
├── Jenkinsfile
└── README.md
```

## Running Locally

Navigate to the version directory and open `index.html` in your browser.

## Docker

```bash
# Build images
docker build -f docker/Dockerfile.v1 -t movie-app:v1 .
docker build -f docker/Dockerfile.v2 -t movie-app:v2 .
docker build -f docker/Dockerfile.v3 -t movie-app:v3 .

# Run containers
docker run -p 3001:80 movie-app:v1
docker run -p 3002:80 movie-app:v2
docker run -p 3003:80 movie-app:v3
```

## Kubernetes

```bash
kubectl apply -f k8s/
```
