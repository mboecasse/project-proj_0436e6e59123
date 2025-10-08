// File: src/controllers/statusController.js
// Generated: 2025-10-08 11:27:03 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_qlw51yuswtgz


const logger = require('../utils/logger');

const { formatSuccess, formatError } = require('../utils/responseFormatter');

/**
 * Returns HTTP 200 OK status
 * @route GET /api/status/ok
 */
exports.getOk = async (req, res, next) => {
  try {
    logger.info('Status OK endpoint called', { ip: req.ip });
    res.status(200).json(formatSuccess({ status: 200 }, 'OK'));
  } catch (error) {
    logger.error('Error in getOk', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 201 Created status
 * @route GET /api/status/created
 */
exports.getCreated = async (req, res, next) => {
  try {
    logger.info('Status Created endpoint called', { ip: req.ip });
    res.status(201).json(formatSuccess({ status: 201 }, 'Created'));
  } catch (error) {
    logger.error('Error in getCreated', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 204 No Content status
 * @route GET /api/status/no-content
 */
exports.getNoContent = async (req, res, next) => {
  try {
    logger.info('Status No Content endpoint called', { ip: req.ip });
    res.status(204).send();
  } catch (error) {
    logger.error('Error in getNoContent', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 400 Bad Request status
 * @route GET /api/status/bad-request
 */
exports.getBadRequest = async (req, res, next) => {
  try {
    logger.info('Status Bad Request endpoint called', { ip: req.ip });
    res.status(400).json(formatError('Bad Request'));
  } catch (error) {
    logger.error('Error in getBadRequest', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 401 Unauthorized status
 * @route GET /api/status/unauthorized
 */
exports.getUnauthorized = async (req, res, next) => {
  try {
    logger.info('Status Unauthorized endpoint called', { ip: req.ip });
    res.status(401).json(formatError('Unauthorized'));
  } catch (error) {
    logger.error('Error in getUnauthorized', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 403 Forbidden status
 * @route GET /api/status/forbidden
 */
exports.getForbidden = async (req, res, next) => {
  try {
    logger.info('Status Forbidden endpoint called', { ip: req.ip });
    res.status(403).json(formatError('Forbidden'));
  } catch (error) {
    logger.error('Error in getForbidden', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 404 Not Found status
 * @route GET /api/status/not-found
 */
exports.getNotFound = async (req, res, next) => {
  try {
    logger.info('Status Not Found endpoint called', { ip: req.ip });
    res.status(404).json(formatError('Not Found'));
  } catch (error) {
    logger.error('Error in getNotFound', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 500 Internal Server Error status
 * @route GET /api/status/server-error
 */
exports.getServerError = async (req, res, next) => {
  try {
    logger.info('Status Server Error endpoint called', { ip: req.ip });
    res.status(500).json(formatError('Internal Server Error'));
  } catch (error) {
    logger.error('Error in getServerError', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns HTTP 503 Service Unavailable status
 * @route GET /api/status/service-unavailable
 */
exports.getServiceUnavailable = async (req, res, next) => {
  try {
    logger.info('Status Service Unavailable endpoint called', { ip: req.ip });
    res.status(503).json(formatError('Service Unavailable'));
  } catch (error) {
    logger.error('Error in getServiceUnavailable', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Returns custom status code based on query parameter
 * @route GET /api/status/custom?code=XXX
 */
exports.getCustomStatus = async (req, res, next) => {
  try {
    const statusCode = parseInt(req.query.code, 10);

    if (!statusCode || statusCode < 100 || statusCode > 599) {
      logger.warn('Invalid status code requested', { code: req.query.code, ip: req.ip });
      return res.status(400).json(formatError('Invalid status code. Must be between 100 and 599'));
    }

    logger.info('Custom status code endpoint called', { statusCode, ip: req.ip });

    if (statusCode === 204) {
      return res.status(statusCode).send();
    }

    if (statusCode >= 200 && statusCode < 300) {
      return res.status(statusCode).json(formatSuccess({ status: statusCode }, `Status ${statusCode}`));
    }

    res.status(statusCode).json(formatError(`Status ${statusCode}`));
  } catch (error) {
    logger.error('Error in getCustomStatus', { error: error.message, stack: error.stack });
    next(error);
  }
};
