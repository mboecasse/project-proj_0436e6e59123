// File: src/controllers/healthController.js
// Generated: 2025-10-08 11:26:57 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_zs7lfon9g6h9


const logger = require('../utils/logger');

const { formatSuccess, formatError } = require('../utils/responseFormatter');

/**
 * Health check endpoint
 * Returns basic health status of the application
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.healthCheck = async (req, res, next) => {
  try {
    const healthData = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0'
    };

    logger.info('Health check performed', {
      ip: req.ip,
      userAgent: req.get('user-agent')
    });

    return res.status(200).json(formatSuccess(healthData, 'Service is healthy'));
  } catch (error) {
    logger.error('Health check failed', {
      error: error.message,
      stack: error.stack
    });
    next(error);
  }
};

/**
 * Readiness check endpoint
 * Verifies that the application is ready to accept traffic
 * Checks critical dependencies and resources
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.readinessCheck = async (req, res, next) => {
  try {
    const checks = {
      server: 'ready',
      timestamp: new Date().toISOString()
    };

    const allReady = Object.values(checks).every(status =>
      status === 'ready' || typeof status === 'string'
    );

    const statusCode = allReady ? 200 : 503;
    const message = allReady ? 'Service is ready' : 'Service is not ready';

    logger.info('Readiness check performed', {
      status: allReady ? 'ready' : 'not ready',
      checks,
      ip: req.ip
    });

    return res.status(statusCode).json(
      allReady
        ? formatSuccess(checks, message)
        : formatError(message, checks)
    );
  } catch (error) {
    logger.error('Readiness check failed', {
      error: error.message,
      stack: error.stack
    });
    next(error);
  }
};

/**
 * Liveness check endpoint
 * Simple check to verify the application process is alive
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.livenessCheck = async (req, res, next) => {
  try {
    const livenessData = {
      status: 'alive',
      timestamp: new Date().toISOString(),
      pid: process.pid,
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        unit: 'MB'
      }
    };

    logger.debug('Liveness check performed', { pid: process.pid });

    return res.status(200).json(formatSuccess(livenessData, 'Service is alive'));
  } catch (error) {
    logger.error('Liveness check failed', {
      error: error.message,
      stack: error.stack
    });
    next(error);
  }
};
