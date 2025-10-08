// File: src/controllers/testDataController.js
// Generated: 2025-10-08 11:27:06 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_70q8trivxe61


const logger = require('../utils/logger');

const { formatSuccess, formatError } = require('../utils/responseFormatter');

// In-memory data store (since no database is configured)

let testDataStore = [];

let nextId = 1;

/**
 * Get all test data
 * @route GET /api/test-data
 */
exports.getAllTestData = async (req, res, next) => {
  try {
    logger.info('Fetching all test data', { count: testDataStore.length });

    res.status(200).json(formatSuccess(testDataStore, 'Test data retrieved successfully'));
  } catch (error) {
    logger.error('Error fetching test data', { error: error.message, stack: error.stack });
    next(error);
  }
};

/**
 * Get test data by ID
 * @route GET /api/test-data/:id
 */
exports.getTestDataById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const numericId = parseInt(id, 10);

    if (isNaN(numericId)) {
      logger.warn('Invalid test data ID format', { id });
      return res.status(400).json(formatError('Invalid ID format'));
    }

    const testData = testDataStore.find(item => item.id === numericId);

    if (!testData) {
      logger.warn('Test data not found', { id: numericId });
      return res.status(404).json(formatError('Test data not found'));
    }

    logger.info('Test data retrieved', { id: numericId });
    res.status(200).json(formatSuccess(testData, 'Test data retrieved successfully'));
  } catch (error) {
    logger.error('Error fetching test data by ID', {
      error: error.message,
      stack: error.stack,
      id: req.params.id
    });
    next(error);
  }
};

/**
 * Create new test data
 * @route POST /api/test-data
 */
exports.createTestData = async (req, res, next) => {
  try {
    const { name, value, description } = req.body;

    if (!name || !value) {
      logger.warn('Missing required fields for test data creation', { body: req.body });
      return res.status(400).json(formatError('Name and value are required'));
    }

    const newTestData = {
      id: nextId++,
      name: String(name).trim(),
      value: String(value).trim(),
      description: description ? String(description).trim() : '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    testDataStore.push(newTestData);

    logger.info('Test data created', {
      id: newTestData.id,
      name: newTestData.name
    });

    res.status(201).json(formatSuccess(newTestData, 'Test data created successfully'));
  } catch (error) {
    logger.error('Error creating test data', {
      error: error.message,
      stack: error.stack,
      body: req.body
    });
    next(error);
  }
};

/**
 * Update test data by ID
 * @route PUT /api/test-data/:id
 */
exports.updateTestData = async (req, res, next) => {
  try {
    const { id } = req.params;
    const numericId = parseInt(id, 10);

    if (isNaN(numericId)) {
      logger.warn('Invalid test data ID format for update', { id });
      return res.status(400).json(formatError('Invalid ID format'));
    }

    const index = testDataStore.findIndex(item => item.id === numericId);

    if (index === -1) {
      logger.warn('Test data not found for update', { id: numericId });
      return res.status(404).json(formatError('Test data not found'));
    }

    const { name, value, description } = req.body;

    if (!name && !value && description === undefined) {
      logger.warn('No fields provided for update', { id: numericId });
      return res.status(400).json(formatError('At least one field (name, value, or description) is required for update'));
    }

    const updatedTestData = {
      ...testDataStore[index],
      ...(name && { name: String(name).trim() }),
      ...(value && { value: String(value).trim() }),
      ...(description !== undefined && { description: String(description).trim() }),
      updatedAt: new Date().toISOString()
    };

    testDataStore[index] = updatedTestData;

    logger.info('Test data updated', {
      id: numericId,
      updatedFields: Object.keys(req.body)
    });

    res.status(200).json(formatSuccess(updatedTestData, 'Test data updated successfully'));
  } catch (error) {
    logger.error('Error updating test data', {
      error: error.message,
      stack: error.stack,
      id: req.params.id,
      body: req.body
    });
    next(error);
  }
};

/**
 * Delete test data by ID
 * @route DELETE /api/test-data/:id
 */
exports.deleteTestData = async (req, res, next) => {
  try {
    const { id } = req.params;
    const numericId = parseInt(id, 10);

    if (isNaN(numericId)) {
      logger.warn('Invalid test data ID format for deletion', { id });
      return res.status(400).json(formatError('Invalid ID format'));
    }

    const index = testDataStore.findIndex(item => item.id === numericId);

    if (index === -1) {
      logger.warn('Test data not found for deletion', { id: numericId });
      return res.status(404).json(formatError('Test data not found'));
    }

    const deletedTestData = testDataStore.splice(index, 1)[0];

    logger.info('Test data deleted', {
      id: numericId,
      name: deletedTestData.name
    });

    res.status(200).json(formatSuccess(deletedTestData, 'Test data deleted successfully'));
  } catch (error) {
    logger.error('Error deleting test data', {
      error: error.message,
      stack: error.stack,
      id: req.params.id
    });
    next(error);
  }
};

/**
 * Delete all test data
 * @route DELETE /api/test-data
 */
exports.deleteAllTestData = async (req, res, next) => {
  try {
    const count = testDataStore.length;
    testDataStore = [];
    nextId = 1;

    logger.info('All test data deleted', { count });

    res.status(200).json(formatSuccess({ deletedCount: count }, 'All test data deleted successfully'));
  } catch (error) {
    logger.error('Error deleting all test data', {
      error: error.message,
      stack: error.stack
    });
    next(error);
  }
};
