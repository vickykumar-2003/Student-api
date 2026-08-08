// server.js
// Entry point of the application. Sets up Express, middleware, routes,
// and starts the server.

import express from "express";
import studentRoutes from "./routes/studentRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Built-in middleware to parse incoming JSON request bodies
app.use(express.json());

// Root route - simple health check / welcome message
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Student Management REST API",
  });
});

// All student-related routes are prefixed with /students
app.use("/students", studentRoutes);

// 404 handler - runs when no route above matched the request
app.use((req, res, next) => {
  const error = new Error(`Route ${req.originalUrl} not found`);
  error.statusCode = 404;
  next(error);
});

// Centralized error-handling middleware (must be registered LAST)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
