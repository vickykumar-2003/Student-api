// middleware/errorHandler.js
// Centralized error-handling middleware.
// Every controller passes errors to `next(error)`, which Express routes
// here (because this middleware has 4 arguments: err, req, res, next).
// This keeps error formatting consistent across the whole API.

const errorHandler = (err, req, res, next) => {
  // Log the full error on the server for debugging
  console.error(`[Error] ${req.method} ${req.originalUrl} -> ${err.message}`);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    error: message,
  });
};

export default errorHandler;
