// File: src/utils/logger.js
// Generated: 2025-10-08 11:26:42 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_utofdkrowi1h


const morgan = require('morgan');


const winston = require('winston');


const winstonLogger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  ),
  defaultMeta: { service: 'rest-api' },
  transports: [
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
      maxsize: 5242880,
      maxFiles: 5
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
      maxsize: 5242880,
      maxFiles: 5
    })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  winstonLogger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    )
  }));
}


const morganStream = {
  write: (message) => {
    winstonLogger.info(message.trim());
  }
};


const morganFormat = process.env.NODE_ENV === 'production'
  ? ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" :response-time ms'
  : 'dev';


const morganMiddleware = morgan(morganFormat, { stream: morganStream });


const logger = {
  info: (message, meta = {}) => {
    winstonLogger.info(message, meta);
  },
  error: (message, meta = {}) => {
    winstonLogger.error(message, meta);
  },
  warn: (message, meta = {}) => {
    winstonLogger.warn(message, meta);
  },
  debug: (message, meta = {}) => {
    winstonLogger.debug(message, meta);
  },
  http: morganMiddleware
};

module.exports = logger;
