// File: src/utils/responseFormatter.js
// Generated: 2025-10-08 11:26:44 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_fuvgsgqgiw0q

* @param {*} data - Response data payload
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code (default: 200)
 * @returns {Object} Formatted success response
 */


const success = (data = null, message = 'Success', statusCode = 200) => {
  return {
    response: {
      success: true,
      data,
      message
    },
    statusCode
  };
};

/**
 * Format error API response
 * @param {string} error - Error message
 * @param {number} statusCode - HTTP status code (default: 500)
 * @param {Object} details - Additional error details (optional)
 * @returns {Object} Formatted error response
 */


const error = (error = 'Internal Server Error', statusCode = 500, details = null) => {
  const response = {
    success: false,
    error
  };

  if (details) {
    response.details = details;
  }

  return {
    response,
    statusCode
  };
};

/**
 * Format validation error response
 * @param {Array} errors - Array of validation errors
 * @returns {Object} Formatted validation error response
 */


const validationError = (errors = []) => {
  return {
    response: {
      success: false,
      error: 'Validation failed',
      details: errors
    },
    statusCode: 400
  };
};

/**
 * Format not found error response
 * @param {string} resource - Resource name that was not found
 * @returns {Object} Formatted not found response
 */


const notFound = (resource = 'Resource') => {
  return {
    response: {
      success: false,
      error: `${resource} not found`
    },
    statusCode: 404
  };
};

/**
 * Format unauthorized error response
 * @param {string} message - Unauthorized message
 * @returns {Object} Formatted unauthorized response
 */


const unauthorized = (message = 'Unauthorized access') => {
  return {
    response: {
      success: false,
      error: message
    },
    statusCode: 401
  };
};

/**
 * Format forbidden error response
 * @param {string} message - Forbidden message
 * @returns {Object} Formatted forbidden response
 */


const forbidden = (message = 'Access forbidden') => {
  return {
    response: {
      success: false,
      error: message
    },
    statusCode: 403
  };
};

/**
 * Send formatted response
 * @param {Object} res - Express response object
 * @param {Object} formattedResponse - Response from formatter functions
 */


const send = (res, formattedResponse) => {
  const { response, statusCode } = formattedResponse;
  res.status(statusCode).json(response);
};

module.exports = {
  success,
  error,
  validationError,
  notFound,
  unauthorized,
  forbidden,
  send
};
