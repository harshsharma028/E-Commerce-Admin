const errorMiddleware = (err, req, res, next) => {
  if (process.env.NODE_ENV === 'development') {
    console.error('DEBUG ERROR:', err);
  }
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Server error';

  // Specific Mongoose Errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((val) => val.message).join(', ');
  }
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value entered';
  }
  if (err.name === 'CastError') {
    statusCode = 404;
    message = `Resource not found with id: ${err.value}`;
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = errorMiddleware;
