
const express = require("express");

const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskController");

// Create task
router.post("/", createTask);

// Task statistics
router.get("/stats", getTaskStats);

// Get all tasks, search, filter and sort
router.get("/", getAllTasks);

// Get single task
router.get("/:id", getTaskById);

// Update task
router.patch("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;
