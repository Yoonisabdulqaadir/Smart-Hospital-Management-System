const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;

  if (process.env.NODE_ENV !== "production") {
    process.stderr.write(`${error.stack || error.message}\n`);
  }

  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal server error",
    issues: error.issues || undefined
  });
};

module.exports = { errorHandler };

