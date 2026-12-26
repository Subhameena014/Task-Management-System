
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const taskRoutes = require("./routes/taskRoutes");

// Middleware to read JSON data
app.use(express.json());
app.use("/api/tasks", taskRoutes);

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

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Task Management System API!"
    });
});
app.use(errorMiddleware);

startServer();
