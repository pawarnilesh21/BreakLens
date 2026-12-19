const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // Invalid JSON
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON format',
    });
  }

  // Request size exceeded
  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      message: 'Request size exceeds 1 MB',
    });
  }

  // MongoDB validation error
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid report data',
    });
  }

  // Database connection error
  if (
    err.name === 'MongoNetworkError' ||
    err.name === 'MongoServerSelectionError'
  ) {
    return res.status(503).json({
      success: false,
      message: 'Database temporarily unavailable',
    });
  }

  // Unexpected server error
  console.error(err.name);

  return res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
};

export default errorHandler;