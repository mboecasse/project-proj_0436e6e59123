// File: src/routes/statusRoutes.js
// Generated: 2025-10-08 11:26:37 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_b0rzepwt9z7y


const express = require('express');


const statusController = require('../controllers/statusController');


const router = express.Router();

// GET /api/status/200 - Success response
router.get('/200', statusController.status200);

// GET /api/status/201 - Created response
router.get('/201', statusController.status201);

// GET /api/status/204 - No content response
router.get('/204', statusController.status204);

// GET /api/status/400 - Bad request response
router.get('/400', statusController.status400);

// GET /api/status/401 - Unauthorized response
router.get('/401', statusController.status401);

// GET /api/status/403 - Forbidden response
router.get('/403', statusController.status403);

// GET /api/status/404 - Not found response
router.get('/404', statusController.status404);

// GET /api/status/500 - Internal server error response
router.get('/500', statusController.status500);

// GET /api/status/503 - Service unavailable response
router.get('/503', statusController.status503);

module.exports = router;
