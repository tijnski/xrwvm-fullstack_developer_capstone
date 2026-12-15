# Dealerships: Full Stack Car Dealership Portal

Project name: **Dealerships** (Best Cars dealership review application). Repository: xrwvm-fullstack developer capstone (fullstack developer capstone).

A full stack web application where users can browse dealerships, filter them by state, read dealer reviews and post their own reviews.

## Stack

- Django (user management, car make and model admin, proxy services)
- React frontend (dealers list, dealer details, review submission)
- Express + MongoDB backend service for dealers and reviews
- Flask sentiment analyzer microservice
- GitHub Actions for linting (flake8 and JSHint)
- Docker and Kubernetes deployment (`server/Dockerfile`, `server/deployment.yaml`)

## Run locally

```
cd server
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

