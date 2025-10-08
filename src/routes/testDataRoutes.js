// File: src/routes/testDataRoutes.js
// Generated: 2025-10-08 11:26:59 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_wpo2m8vdhjco


const express = require('express');


const testDataController = require('../controllers/testDataController');

const { validateTestData, validateTestDataUpdate } = require('../middleware/validator');


const router = express.Router();

router.post('/', validateTestData, testDataController.createTestData);
router.get('/', testDataController.getAllTestData);
router.get('/:id', testDataController.getTestDataById);
router.put('/:id', validateTestDataUpdate, testDataController.updateTestData);
router.delete('/:id', testDataController.deleteTestData);

module.exports = router;
