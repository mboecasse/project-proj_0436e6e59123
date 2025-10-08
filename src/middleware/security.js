// File: src/middleware/security.js
// Generated: 2025-10-08 11:27:11 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_njfivjmpy93d


const config = require('../config/env');


const cors = require('cors');


const helmet = require('helmet');


const logger = require('../utils/logger');


const mongoSanitize = require('express-mongo-sanitize');


const rateLimit = require('express-rate-limit');


const xss = require('xss-clean');

/**
 * Configure CORS options based on environment
 * @returns {Object} CORS configuration object
 */


const getCorsOptions = () => {
  const allowedOrigins = config.cors.allowedOrigins || ['http://localhost:3000'];

  return {
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || config.env === 'development') {
        callback(null, true);
      } else {
        logger.warn('CORS blocked request', { origin });
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['X-Total-Count', 'X-Page-Count'],
    maxAge: 86400
  };
};

/**
 * Configure Helmet security headers
 * @returns {Object} Helmet configuration object
 */


const getHelmetOptions = () => {
  return {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"]
      }
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true
    },
    noSniff: true,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    xssFilter: true
  };
};

/**
 * Configure rate limiting
 * @returns {Object} Rate limiter middleware
 */


const getRateLimiter = () => {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
      success: false,
      error: 'Too many requests from this IP, please try again later'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      logger.warn('Rate limit exceeded', {
        ip: req.ip,
        path: req.path,
        method: req.method
      });
      res.status(429).json({
        success: false,
        error: 'Too many requests from this IP, please try again later'
      });
    }
  });
};

/**
 * Apply all security middleware to Express app
 * @param {Object} app - Express application instance
 */


const applySecurity = (app) => {
  try {
    app.use(helmet(getHelmetOptions()));
    logger.info('Helmet security headers configured');

    app.use(cors(getCorsOptions()));
    logger.info('CORS configured', {
      allowedOrigins: config.cors.allowedOrigins || ['http://localhost:3000']
    });

    app.use(xss());
    logger.info('XSS protection enabled');

    app.use(mongoSanitize({
      replaceWith: '_',
      onSanitize: ({ req, key }) => {
        logger.warn('Data sanitized', {
          ip: req.ip,
          key,
          path: req.path
        });
      }
    }));
    logger.info('MongoDB injection protection enabled');

    app.use(getRateLimiter());
    logger.info('Rate limiting configured');

    app.disable('x-powered-by');

    app.use((req, res, next) => {
      res.removeHeader('X-Powered-By');
      next();
    });

    logger.info('Security middleware applied successfully');
  } catch (error) {
    logger.error('Failed to apply security middleware', {
      error: error.message,
      stack: error.stack
    });
    throw error;
  }
};

/**
 * Strict rate limiter for sensitive endpoints (auth, password reset)
 */


const strictRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    error: 'Too many attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    logger.warn('Strict rate limit exceeded', {
      ip: req.ip,
      path: req.path,
      method: req.method
    });
    res.status(429).json({
      success: false,
      error: 'Too many attempts, please try again later'
    });
  }
});

/**
 * API rate limiter for general API endpoints
 */


const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: {
    success: false,
    error: 'API rate limit exceeded'
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    logger.warn('API rate limit exceeded', {
      ip: req.ip,
      path: req.path,
      method: req.method
    });
    res.status(429).json({
      success: false,
      error: 'API rate limit exceeded'
    });
  }
});

module.exports = {
  applySecurity,
  strictRateLimiter,
  apiRateLimiter,
  getCorsOptions,
  getHelmetOptions,
  getRateLimiter
};
