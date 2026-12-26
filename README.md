# Task Management System

A REST API-based Task Management System built using Node.js, Express.js and MongoDB. This project allows users to create, view, update, delete, search and manage tasks based on their status and priority.

## Features

- Create new tasks
- View all tasks
- Retrieve a single task using its ID
- Update existing tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling
- MongoDB database integration

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- Git and GitHub

## Project Structure

```text
TaskManagementSystem/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── Screenshots/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── README.md
└── Task Management System API.postman_collection.json
```

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Subhameena014/Task-Management-System.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Task-Management-System
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory using `.env.example` as a reference.

5. Add your MongoDB connection string and port to the `.env` file.

6. Start the server:

   ```bash
   npm run dev
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

### Additional Query Parameters

- `?status=Pending` – Filter by status
- `?priority=High` – Filter by priority
- `?search=Node.js` – Search tasks
- `?sort=latest` – Sort latest tasks
- `?sort=oldest` – Sort oldest tasks
- `?sort=dueDate` – Sort by due date

## Database

MongoDB Atlas is used to store task information. Mongoose is used for database connectivity and schema management.

## API Testing

All API endpoints are tested using Postman.

The exported Postman collection is included in this repository:

`Task Management System API.postman_collection.json`

## Screenshots

Postman API testing screenshots are available in the `Screenshots` folder.

## Environment Variables

The project requires the following environment variables:

- `PORT`
- `MONGO_URI`

Refer to `.env.example` for the configuration format.

**Note:** The actual `.env` file containing database credentials is excluded from GitHub.

## AI Assistance

AI tools were used for learning, understanding concepts, debugging errors and guidance during project development. The API endpoints were implemented and tested using Postman.

## Author

Subhameena