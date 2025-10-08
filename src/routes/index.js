// File: src/routes/index.js
// Generated: 2025-10-08 11:26:43 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_n3wt5clj9zo6


const express = require('express');


const logger = require('../utils/logger');


const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  logger.info('Health check endpoint accessed');
  res.status(200).json({
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    },
    message: 'Service is running'
  });
});

// API info endpoint
router.get('/', (req, res) => {
  logger.info('Root endpoint accessed');
  res.status(200).json({
    success: true,
    data: {
      name: 'Simple REST API',
      version: '1.0.0',
      description: 'Smoke testing API',
      endpoints: {
        health: '/health',
        root: '/'
      }
    },
    message: 'Welcome to the API'
  });
});

// 404 handler for undefined routes
router.use('*', (req, res) => {
  logger.warn('Route not found', {
    method: req.method,
    path: req.originalUrl,
    ip: req.ip
  });
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

module.exports = router;
