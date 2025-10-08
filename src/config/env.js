// File: src/config/env.js
// Generated: 2025-10-08 11:26:49 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_7mgdbs8bbiq8


const dotenv = require('dotenv');


const path = require('path');

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

/**
 * Environment configuration object
 * Single source of truth for all environment variables
 */


const env = {
  // Application
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  HOST: process.env.HOST || 'localhost',

  // API
  API_VERSION: process.env.API_VERSION || 'v1',
  API_PREFIX: process.env.API_PREFIX || '/api',

  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*',

  // Rate Limiting
  RATE_LIMIT_WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
  RATE_LIMIT_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),

  // Logging
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  LOG_FORMAT: process.env.LOG_FORMAT || 'combined',

  // Security
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '24h',
  BCRYPT_ROUNDS: parseInt(process.env.BCRYPT_ROUNDS || '12', 10),

  // Request
  REQUEST_BODY_LIMIT: process.env.REQUEST_BODY_LIMIT || '10mb',
  REQUEST_TIMEOUT_MS: parseInt(process.env.REQUEST_TIMEOUT_MS || '30000', 10),
};

/**
 * Validation rules for environment variables
 */


const validationRules = {
  NODE_ENV: {
    required: true,
    validate: (value) => ['development', 'production', 'test'].includes(value),
    message: 'NODE_ENV must be one of: development, production, test'
  },
  PORT: {
    required: true,
    validate: (value) => value > 0 && value < 65536,
    message: 'PORT must be between 1 and 65535'
  },
  JWT_SECRET: {
    required: env.NODE_ENV === 'production',
    validate: (value) => !value || value.length >= 32,
    message: 'JWT_SECRET must be at least 32 characters in production'
  },
  BCRYPT_ROUNDS: {
    required: false,
    validate: (value) => value >= 10 && value <= 15,
    message: 'BCRYPT_ROUNDS must be between 10 and 15'
  },
  RATE_LIMIT_WINDOW_MS: {
    required: false,
    validate: (value) => value > 0,
    message: 'RATE_LIMIT_WINDOW_MS must be positive'
  },
  RATE_LIMIT_MAX_REQUESTS: {
    required: false,
    validate: (value) => value > 0,
    message: 'RATE_LIMIT_MAX_REQUESTS must be positive'
  },
  LOG_LEVEL: {
    required: false,
    validate: (value) => ['error', 'warn', 'info', 'debug'].includes(value),
    message: 'LOG_LEVEL must be one of: error, warn, info, debug'
  }
};

/**
 * Validates environment configuration
 * @throws {Error} If validation fails
 */


function validateEnv() {
  const errors = [];

  for (const [key, rule] of Object.entries(validationRules)) {
    const value = env[key];

    // Check required fields
    if (rule.required && (value === undefined || value === null || value === '')) {
      errors.push(`${key} is required but not set`);
      continue;
    }

    // Skip validation if value is not set and not required
    if (!value && !rule.required) {
      continue;
    }

    // Run custom validation
    if (rule.validate && !rule.validate(value)) {
      errors.push(rule.message);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Environment validation failed:\n${errors.join('\n')}`);
  }
}

/**
 * Gets environment variable value
 * @param {string} key - Environment variable key
 * @param {*} defaultValue - Default value if not found
 * @returns {*} Environment variable value
 */


function get(key, defaultValue = undefined) {
  return env[key] !== undefined ? env[key] : defaultValue;
}

/**
 * Checks if running in production
 * @returns {boolean}
 */


function isProduction() {
  return env.NODE_ENV === 'production';
}

/**
 * Checks if running in development
 * @returns {boolean}
 */


function isDevelopment() {
  return env.NODE_ENV === 'development';
}

/**
 * Checks if running in test
 * @returns {boolean}
 */


function isTest() {
  return env.NODE_ENV === 'test';
}

// Validate environment on load
try {
  validateEnv();
} catch (error) {
  console.error('Environment validation failed:', error.message);
  process.exit(1);
}

module.exports = {
  ...env,
  get,
  isProduction,
  isDevelopment,
  isTest,
  validateEnv
};
