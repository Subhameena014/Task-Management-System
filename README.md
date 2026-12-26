# Task Management System API

A RESTful Task Management System built using Node.js, Express.js, and MongoDB. This API allows users to create, view, update, delete, search, filter, and sort tasks.

## Live API

**Base URL:**  
https://task-management-system-eqhz.onrender.com

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a single task by ID
- Update task details
- Delete tasks
- Filter tasks by status and priority
- Search tasks
- Sort tasks by date and due date
- View task statistics
- Error handling and input validation

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get a task by ID |
| PUT/PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

*Additional filtering, searching, and sorting options are available through query parameters.*

## Postman API Testing

The Postman collection is included in this repository.

**Collection file:** `Task Management System API.postman_collection.json`

To test the API:

1. Open Postman.
2. Click **Import**.
3. Select the Postman collection JSON file from this repository.
4. Use the live base URL: `https://task-management-system-eqhz.onrender.com`.
5. Run the requests to test the API endpoints.

## Screenshots

API testing screenshots are available in the `Screenshots` folder.

## Run Locally

1. Clone this repository.
2. Install dependencies:

   `npm install`

3. Create a `.env` file in the project root:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

4. Start the server:

   `npm start`

The API will run at `http://localhost:5000`.

## AI Assistance

AI tools were used for learning support, guidance, debugging, and documentation during project development.

## Author

Developed as an individual project.
