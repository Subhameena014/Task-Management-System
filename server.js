const express = require("express");
const dotenv = require("dotenv");

// Load environment variables first
dotenv.config();

const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");

// Initialize Express
const app = express();
const taskRoutes = require("./routes/taskRoutes");

// Middleware
app.use(express.json());

// API routes
app.use("/api/tasks", taskRoutes);

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Task Management System API!"
    });
});

// Error handling middleware
app.use(errorMiddleware);

// Connect to MongoDB and start server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();