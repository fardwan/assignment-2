# Assignment 2 - RESTful API with Express & Sequelize

## Project Overview
This is a simple backend project to manage **Users** and **Tasks**.  
It uses:

- Node.js + Express
- PostgreSQL + Sequelize
- Basic CRUD operations with simple validation

---

## A.INSTALLATION & SETUP

## 1. Clone the project:

- git clone <repo-url>
- cd assignment-2
- npm install

## 2.Create a .env file in the root folder and set your database info:

- DB_NAME=WanShop_db
- DB_USER=<my username>
- DB_PASS=<my password>
- DB_HOST=localhost

## 3.Start the server:

- node server.js
- The server will run at http://localhost:3000

## 4.Database

- Make sure PostgreSQL is running.
- Database WanShop_db is needed.
- Tables (Users and Tasks) will be created automatically when the server starts using Sequelize.

## B.API Endpoints
## 1.USERS.

- GET /api/users → Get all users
- GET /api/users/:id → Get a single user
- POST /api/users → Create a new user

## Request example:
{
"username": "fardwan",
"email": "fardwan@example.com",
"password": "12345678"
}
- PUT /api/users/:id → Update user
- DELETE /api/users/:id → Delete user

## 2.TASKS
- GET /api/tasks → Get all tasks (with nested user info)
- GET /api/tasks/:id → Get single task (with nested user info)
- POST /api/tasks → Create a new task

## Request example:
{
"name": "finish assignment",
"details": "complete sequelize homework",
"userId": 1
}
- PUT /api/tasks/:id → Update task
- DELETE /api/tasks/:id → Delete task

## NOTES
- Always provide a valid userId when creating/updating tasks.
- API returns proper HTTP status codes for success or errors.
- Use tools like Postman to test all endpoints.