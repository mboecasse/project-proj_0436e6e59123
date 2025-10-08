// File: src/middleware/validator.js
// Generated: 2025-10-08 11:26:53 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_fcu65krw7rpr


const logger = require('../utils/logger');

const { formatError } = require('../utils/responseFormatter');

const { validationResult } = require('express-validator');

/**
 * Validation middleware that processes express-validator results
 * Returns consistent error responses for validation failures
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */


const validate = (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map(error => ({
        field: error.path || error.param,
        message: error.msg,
        value: error.value
      }));

      logger.warn('Validation failed', {
        path: req.path,
        method: req.method,
        errors: errorMessages,
        ip: req.ip,
        userAgent: req.get('user-agent')
      });

      return res.status(400).json(formatError('Validation failed', errorMessages));
    }

    next();
  } catch (error) {
    logger.error('Validation middleware error', {
      error: error.message,
      stack: error.stack,
      path: req.path,
      method: req.method
    });
    next(error);
  }
};

/**
 * Creates a validation middleware chain
 * Combines validation rules with error handling
 *
 * @param {Array} validations - Array of express-validator validation chains
 * @returns {Array} Array of middleware functions
 */


const validateRequest = (validations) => {
  return [
    ...validations,
    validate
  ];
};

module.exports = {
  validate,
  validateRequest
};
