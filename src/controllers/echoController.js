// File: src/controllers/echoController.js
// Generated: 2025-10-08 11:27:03 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_ibglfq3oec0e


const logger = require('../utils/logger');

const { formatSuccess, formatError } = require('../utils/responseFormatter');

/**
 * Echo GET request data
 * Returns query parameters, headers, and request metadata
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.echoGet = async (req, res, next) => {
  try {
    logger.info('Echo GET request received', {
      path: req.path,
      query: req.query,
      ip: req.ip
    });

    const responseData = {
      method: 'GET',
      path: req.path,
      query: req.query,
      headers: {
        'content-type': req.get('content-type'),
        'user-agent': req.get('user-agent'),
        'accept': req.get('accept')
      },
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    res.status(200).json(formatSuccess(responseData, 'GET request echoed successfully'));
  } catch (error) {
    logger.error('Echo GET failed', {
      error: error.message,
      stack: error.stack,
      path: req.path
    });
    next(error);
  }
};

/**
 * Echo POST request data
 * Returns body, query parameters, headers, and request metadata
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.echoPost = async (req, res, next) => {
  try {
    logger.info('Echo POST request received', {
      path: req.path,
      bodySize: JSON.stringify(req.body).length,
      ip: req.ip
    });

    const responseData = {
      method: 'POST',
      path: req.path,
      body: req.body,
      query: req.query,
      headers: {
        'content-type': req.get('content-type'),
        'user-agent': req.get('user-agent'),
        'accept': req.get('accept')
      },
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    res.status(200).json(formatSuccess(responseData, 'POST request echoed successfully'));
  } catch (error) {
    logger.error('Echo POST failed', {
      error: error.message,
      stack: error.stack,
      path: req.path
    });
    next(error);
  }
};

/**
 * Echo PUT request data
 * Returns body, query parameters, headers, and request metadata
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.echoPut = async (req, res, next) => {
  try {
    logger.info('Echo PUT request received', {
      path: req.path,
      bodySize: JSON.stringify(req.body).length,
      ip: req.ip
    });

    const responseData = {
      method: 'PUT',
      path: req.path,
      body: req.body,
      query: req.query,
      headers: {
        'content-type': req.get('content-type'),
        'user-agent': req.get('user-agent'),
        'accept': req.get('accept')
      },
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    res.status(200).json(formatSuccess(responseData, 'PUT request echoed successfully'));
  } catch (error) {
    logger.error('Echo PUT failed', {
      error: error.message,
      stack: error.stack,
      path: req.path
    });
    next(error);
  }
};

/**
 * Echo DELETE request data
 * Returns query parameters, headers, and request metadata
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.echoDelete = async (req, res, next) => {
  try {
    logger.info('Echo DELETE request received', {
      path: req.path,
      query: req.query,
      ip: req.ip
    });

    const responseData = {
      method: 'DELETE',
      path: req.path,
      query: req.query,
      headers: {
        'content-type': req.get('content-type'),
        'user-agent': req.get('user-agent'),
        'accept': req.get('accept')
      },
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    res.status(200).json(formatSuccess(responseData, 'DELETE request echoed successfully'));
  } catch (error) {
    logger.error('Echo DELETE failed', {
      error: error.message,
      stack: error.stack,
      path: req.path
    });
    next(error);
  }
};

/**
 * Echo PATCH request data
 * Returns body, query parameters, headers, and request metadata
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.echoPatch = async (req, res, next) => {
  try {
    logger.info('Echo PATCH request received', {
      path: req.path,
      bodySize: JSON.stringify(req.body).length,
      ip: req.ip
    });

    const responseData = {
      method: 'PATCH',
      path: req.path,
      body: req.body,
      query: req.query,
      headers: {
        'content-type': req.get('content-type'),
        'user-agent': req.get('user-agent'),
        'accept': req.get('accept')
      },
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    res.status(200).json(formatSuccess(responseData, 'PATCH request echoed successfully'));
  } catch (error) {
    logger.error('Echo PATCH failed', {
      error: error.message,
      stack: error.stack,
      path: req.path
    });
    next(error);
  }
};

/**
 * Echo all request headers
 * Returns complete headers object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
exports.echoHeaders = async (req, res, next) => {
  try {
    logger.info('Echo headers request received', {
      path: req.path,
      headerCount: Object.keys(req.headers).length,
      ip: req.ip
    });

    const responseData = {
      headers: req.headers,
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    res.status(200).json(formatSuccess(responseData, 'Headers echoed successfully'));
  } catch (error) {
    logger.error('Echo headers failed', {
      error: error.message,
      stack: error.stack,
      path: req.path
    });
    next(error);
  }
};
