.
├── .env.example              # Environment variables template
├── .gitignore               # Git ignore rules
├── README.md                # This file
├── jest.config.js           # Jest testing configuration
├── package.json             # Project dependencies and scripts
├── src/
│   ├── app.js              # Express app configuration
│   ├── server.js           # HTTP server entry point
│   ├── config/
│   │   └── env.js          # Environment variable validation
│   ├── controllers/
│   │   ├── echoController.js       # Echo endpoint logic
│   │   ├── healthController.js     # Health check logic
│   │   ├── statusController.js     # Status code generation logic
│   │   └── testDataController.js   # Test data CRUD logic
│   ├── middleware/
│   │   ├── errorHandler.js        # Global error handler
│   │   ├── rateLimiter.js         # Rate limiting config
│   │   ├── requestLogger.js       # Request logging setup
│   │   ├── security.js            # Security headers (Helmet)
│   │   └── validator.js           # Input validation rules
│   ├── routes/
│   │   ├── echoRoutes.js          # Echo endpoint routes
│   │   ├── healthRoutes.js        # Health check routes
│   │   ├── index.js               # Route aggregator
│   │   ├── statusRoutes.js        # Status code routes
│   │   └── testDataRoutes.js      # Test data CRUD routes
│   └── utils/
│       ├── dataStore.js           # In-memory data storage
│       ├── logger.js              # Winston logger config
│       ├── responseFormatter.js   # Standardized responses
│       └── testValidators.js      # Custom validators
└── tests/
    ├── setup.js             # Jest global setup
    ├── echo.test.js         # Echo endpoint tests
    ├── health.test.js       # Health endpoint tests
    ├── status.test.js       # Status code tests
    └── testData.test.js     # Test data CRUD tests
