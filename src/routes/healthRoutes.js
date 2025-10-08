// File: src/routes/healthRoutes.js
// Generated: 2025-10-08 11:26:36 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_v838irrd46k0


const express = require('express');


const healthController = require('../controllers/healthController');


const router = express.Router();

router.get('/', healthController.getHealth);
router.get('/ready', healthController.getReadiness);
router.get('/live', healthController.getLiveness);

module.exports = router;
