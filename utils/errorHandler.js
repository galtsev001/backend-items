const Logger = require('./logger');

class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

const errorHandler = (error, operation = 'unknown') => {
  Logger.error(`Error in ${operation}:`, error);
  
  if (error instanceof AppError) {
    return {
      success: false,
      error: error.message,
      statusCode: error.statusCode
    };
  }

  return {
    success: false,
    error: 'Internal server error',
    statusCode: 500
  };
};

const asyncHandler = (fn, operation) => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      const handledError = errorHandler(error, operation);
      res.status(handledError.statusCode).json(handledError);
    }
  };
};

module.exports = {
  AppError,
  errorHandler,
  asyncHandler
};