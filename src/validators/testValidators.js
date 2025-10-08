// File: src/validators/testValidators.js
// Generated: 2025-10-08 11:26:45 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_0hkah6gmvv9x


const { body, param, query, validationResult } = require('express-validator');


const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array()
    });
  }
  next();
};


const healthCheckValidation = [
  validateRequest
];


const echoValidation = [
  body('message')
    .exists().withMessage('Message is required')
    .isString().withMessage('Message must be a string')
    .trim()
    .isLength({ min: 1, max: 1000 }).withMessage('Message must be between 1 and 1000 characters'),
  validateRequest
];


const timeValidation = [
  query('format')
    .optional()
    .isIn(['iso', 'unix', 'locale']).withMessage('Format must be one of: iso, unix, locale'),
  validateRequest
];


const statusValidation = [
  param('code')
    .exists().withMessage('Status code is required')
    .isInt({ min: 100, max: 599 }).withMessage('Status code must be between 100 and 599'),
  validateRequest
];


const delayValidation = [
  query('ms')
    .optional()
    .isInt({ min: 0, max: 10000 }).withMessage('Delay must be between 0 and 10000 milliseconds'),
  validateRequest
];


const randomValidation = [
  query('min')
    .optional()
    .isInt().withMessage('Min must be an integer'),
  query('max')
    .optional()
    .isInt().withMessage('Max must be an integer')
    .custom((value, { req }) => {
      const min = parseInt(req.query.min) || 0;
      const max = parseInt(value);
      if (max <= min) {
        throw new Error('Max must be greater than min');
      }
      return true;
    }),
  validateRequest
];


const uuidValidation = [
  query('count')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Count must be between 1 and 100'),
  validateRequest
];


const base64EncodeValidation = [
  body('text')
    .exists().withMessage('Text is required')
    .isString().withMessage('Text must be a string')
    .isLength({ min: 1, max: 10000 }).withMessage('Text must be between 1 and 10000 characters'),
  validateRequest
];


const base64DecodeValidation = [
  body('encoded')
    .exists().withMessage('Encoded string is required')
    .isString().withMessage('Encoded must be a string')
    .isBase64().withMessage('Invalid base64 string'),
  validateRequest
];


const hashValidation = [
  body('text')
    .exists().withMessage('Text is required')
    .isString().withMessage('Text must be a string')
    .isLength({ min: 1, max: 10000 }).withMessage('Text must be between 1 and 10000 characters'),
  body('algorithm')
    .optional()
    .isIn(['md5', 'sha1', 'sha256', 'sha512']).withMessage('Algorithm must be one of: md5, sha1, sha256, sha512'),
  validateRequest
];


const jsonValidation = [
  body('data')
    .exists().withMessage('Data is required')
    .custom((value) => {
      if (typeof value !== 'object' || value === null) {
        throw new Error('Data must be a valid JSON object');
      }
      return true;
    }),
  validateRequest
];

module.exports = {
  healthCheckValidation,
  echoValidation,
  timeValidation,
  statusValidation,
  delayValidation,
  randomValidation,
  uuidValidation,
  base64EncodeValidation,
  base64DecodeValidation,
  hashValidation,
  jsonValidation,
  validateRequest
};
