// File: tests/setup.js
// Generated: 2025-10-08 11:26:42 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_wu9c3jv3vr46


const { MongoMemoryServer } = require('mongodb-memory-server');


let mongoServer;

module.exports = async () => {
  if (process.env.NODE_ENV === 'test') {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    process.env.MONGODB_URI = mongoUri;
    process.env.NODE_ENV = 'test';
    process.env.PORT = '0';
    process.env.LOG_LEVEL = 'error';
  }
};

module.exports.teardown = async () => {
  if (mongoServer) {
    await mongoServer.stop();
  }
};
