# Task Management System

A REST API-based Task Management System developed using Node.js, Express.js and MongoDB.

## Features
- Create, view, update and delete tasks
- Search tasks by title
- Filter tasks by status and priority
- Sort tasks by creation date and due date
- Task statistics and summary
- Input validation and error handling
- MongoDB database integration

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Postman

## Project Structure
- config – Database connection
- models – Task schema
- controllers – Task operations
- routes – API routes
- middleware – Error handling
- server.js – Application entry point

## Installation and Setup

1. Clone this repository.
2. Install dependencies:

   `npm install`

3. Create a `.env` file in the root folder using `.env.example` as a reference.
4. Add your MongoDB connection string and PORT to `.env`.
5. Start the development server:

   `npm run dev`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get single task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Task statistics |

Additional query parameters support search, filtering and sorting.

## API Testing

All API endpoints were tested using Postman.

Postman collection: `Task-Management-System-API.json`

## Environment Variables

See `.env.example` for the required configuration.

Never upload your actual `.env` file or database credentials.

## AI Assistance

AI tools were used for guidance, understanding concepts, debugging and improving the project during development. The implementation was tested using Postman.

## Author

Subhameena
