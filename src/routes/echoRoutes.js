// File: src/routes/echoRoutes.js
// Generated: 2025-10-08 11:27:02 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_sr4vk0u82tjq


const echoController = require('../controllers/echoController');


const express = require('express');

const { body, query } = require('express-validator');

const { validate } = require('../middleware/validator');


const router = express.Router();

// Validation schemas


const echoBodyValidation = [
  body('message')
    .notEmpty()
    .withMessage('Message is required')
    .isString()
    .withMessage('Message must be a string')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Message must be between 1 and 1000 characters')
];


const echoQueryValidation = [
  query('text')
    .optional()
    .isString()
    .withMessage('Text must be a string')
    .trim()
    .isLength({ max: 500 })
    .withMessage('Text must not exceed 500 characters')
];

// Routes
router.get('/', echoController.getEcho);
router.get('/query', validate(echoQueryValidation), echoController.getEchoQuery);
router.post('/', validate(echoBodyValidation), echoController.postEcho);
router.get('/health', echoController.healthCheck);

module.exports = router;
