# Overview
This project involved the containerization and deployment of a full-stack yolo application using Docker.


# Requirements
Install the docker engine here:
- [Docker](https://docs.docker.com/engine/install/) 

## How to launch the application 


![Alt text](image.png)

## How to run the app
Use vagrant up --provison command


## Kubernetes Deployment on Google Kubernetes Engine (GKE)

### Project Overview
Yolomy is a MERN stack application deployed using Docker containers and Kubernetes on Google Cloud Platform.

### Technologies Used
- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend framework
- Node.js – Backend runtime
- Docker – Containerization
- Docker Hub – Container image registry
- Kubernetes – Container orchestration
- Google Kubernetes Engine (GKE) – Cloud deployment

### Docker Images
- Backend: ckiprutto/yolo-backend:v1.0.0
- Frontend: ckiprutto/yolo-frontend:v1.0.1

### Kubernetes Architecture
The application runs in the `yolomy` namespace.

1. Frontend: React application served through Nginx.
2. Backend: Node.js and Express API running on port 5000.
3. Database: MongoDB running as a StatefulSet.
4. Persistent Storage: Kubernetes PersistentVolumeClaim.
5. Frontend Service: LoadBalancer exposing the application publicly.
6. Backend Service: ClusterIP allowing internal communication.

### Deployment Commands

Create the namespace:

kubectl apply -f k8s/namespace.yaml

Deploy MongoDB:

kubectl apply -f k8s/mongodb.yaml

Deploy the backend:

kubectl apply -f k8s/backend.yaml

Deploy the frontend:

kubectl apply -f k8s/frontend.yaml

Check deployment status:

kubectl get all -n yolomy

Get the public IP:

kubectl get service frontend -n yolomy

### Application Access
Access the application using the external IP assigned to the frontend LoadBalancer: http://34.35.191.39/ 

