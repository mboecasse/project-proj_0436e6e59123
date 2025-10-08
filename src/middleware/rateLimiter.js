// File: src/middleware/rateLimiter.js
// Generated: 2025-10-08 11:26:59 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_hvo3abi8a285


const logger = require('../utils/logger');


const rateLimit = require('express-rate-limit');


const createRateLimiter = (options = {}) => {
  const {
    windowMs = 15 * 60 * 1000,
    max = 100,
    message = 'Too many requests from this IP, please try again later.',
    standardHeaders = true,
    legacyHeaders = false,
    skipSuccessfulRequests = false,
    skipFailedRequests = false,
    keyGenerator = (req) => req.ip,
    handler = (req, res) => {
      logger.warn('Rate limit exceeded', {
        ip: req.ip,
        path: req.path,
        method: req.method,
        userAgent: req.get('user-agent')
      });
      res.status(429).json({
        success: false,
        error: message
      });
    }
  } = options;

  return rateLimit({
    windowMs,
    max,
    message,
    standardHeaders,
    legacyHeaders,
    skipSuccessfulRequests,
    skipFailedRequests,
    keyGenerator,
    handler
  });
};


const apiLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again after 15 minutes.'
});


const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many authentication attempts from this IP, please try again after 15 minutes.',
  skipSuccessfulRequests: true
});


const strictLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 10,
  message: 'Too many requests from this IP, please try again after 1 minute.'
});


const createAccountLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  max: 3,
  message: 'Too many account creation attempts from this IP, please try again after 1 hour.'
});

module.exports = {
  createRateLimiter,
  apiLimiter,
  authLimiter,
  strictLimiter,
  createAccountLimiter
};
