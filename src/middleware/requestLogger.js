// File: src/middleware/requestLogger.js
// Generated: 2025-10-08 11:26:50 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_kg7ilk27pk5u


const logger = require('../utils/logger');

/**
 * Request logging middleware
 * Logs incoming requests and tracks response times
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */


const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  // Capture original end function
  const originalEnd = res.end;

  // Override end function to log after response is sent
  res.end = function(...args) {
    const duration = Date.now() - startTime;

    // Log request details with response time
    logger.info('Request completed', {
      method: req.method,
      url: req.originalUrl || req.url,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent'),
      contentLength: res.get('content-length')
    });

    // Call original end function
    originalEnd.apply(res, args);
  };

  // Log incoming request
  logger.info('Incoming request', {
    method: req.method,
    url: req.originalUrl || req.url,
    ip: req.ip || req.connection.remoteAddress,
    userAgent: req.get('user-agent')
  });

  next();
};

module.exports = requestLogger;
