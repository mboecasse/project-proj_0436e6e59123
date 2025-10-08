// File: tests/echo.test.js
// Generated: 2025-10-08 11:28:52 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_rh0x9u01nv8a


const app = require('../src/app');


const request = require('supertest');

describe('Echo Endpoint Integration Tests', () => {
  describe('GET /api/echo', () => {
    it('should return 200 and echo the message query parameter', async () => {
      const message = 'Hello World';
      const response = await request(app)
        .get('/api/echo')
        .query({ message });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('message', message);
    });

    it('should return 200 with default message when no query parameter provided', async () => {
      const response = await request(app)
        .get('/api/echo');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('message');
      expect(typeof response.body.data.message).toBe('string');
    });

    it('should handle empty string message', async () => {
      const response = await request(app)
        .get('/api/echo')
        .query({ message: '' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('message', '');
    });

    it('should handle special characters in message', async () => {
      const message = 'Hello @#$%^&*()_+-=[]{}|;:,.<>?/~`';
      const response = await request(app)
        .get('/api/echo')
        .query({ message });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('message', message);
    });

    it('should handle unicode characters in message', async () => {
      const message = 'Hello 世界 🌍 مرحبا';
      const response = await request(app)
        .get('/api/echo')
        .query({ message });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('message', message);
    });

    it('should handle very long message strings', async () => {
      const message = 'a'.repeat(1000);
      const response = await request(app)
        .get('/api/echo')
        .query({ message });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('message', message);
    });

    it('should return consistent response structure', async () => {
      const response = await request(app)
        .get('/api/echo')
        .query({ message: 'test' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(typeof response.body.success).toBe('boolean');
      expect(typeof response.body.data).toBe('object');
    });

    it('should handle multiple query parameters and only use message', async () => {
      const message = 'test message';
      const response = await request(app)
        .get('/api/echo')
        .query({ message, extra: 'ignored', another: 'param' });

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty('message', message);
    });
  });

  describe('POST /api/echo', () => {
    it('should return 200 and echo the message from request body', async () => {
      const message = 'Hello from POST';
      const response = await request(app)
        .post('/api/echo')
        .send({ message })
        .set('Content-Type', 'application/json');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('message', message);
    });

    it('should return 200 with default message when no body provided', async () => {
      const response = await request(app)
        .post('/api/echo')
        .send({})
        .set('Content-Type', 'application/json');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('message');
    });

    it('should handle empty string message in body', async () => {
      const response = await request(app)
        .post('/api/echo')
        .send({ message: '' })
        .set('Content-Type', 'application/json');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('message', '');
    });

    it('should handle JSON with nested objects', async () => {
      const message = 'nested test';
      const response = await request(app)
        .post('/api/echo')
        .send({ message, nested: { key: 'value' } })
        .set('Content-Type', 'application/json');

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty('message', message);
    });

    it('should handle malformed JSON gracefully', async () => {
      const response = await request(app)
        .post('/api/echo')
        .send('{"message": invalid json}')
        .set('Content-Type', 'application/json');

      expect(response.status).toBeGreaterThanOrEqual(400);
    });

    it('should return consistent response structure for POST', async () => {
      const response = await request(app)
        .post('/api/echo')
        .send({ message: 'test' })
        .set('Content-Type', 'application/json');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(typeof response.body.success).toBe('boolean');
      expect(typeof response.body.data).toBe('object');
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent');

      expect(response.status).toBe(404);
    });

    it('should handle unsupported HTTP methods', async () => {
      const response = await request(app)
        .put('/api/echo')
        .send({ message: 'test' });

      expect(response.status).toBeGreaterThanOrEqual(400);
    });

    it('should handle PATCH method', async () => {
      const response = await request(app)
        .patch('/api/echo')
        .send({ message: 'test' });

      expect(response.status).toBeGreaterThanOrEqual(400);
    });

    it('should handle DELETE method', async () => {
      const response = await request(app)
        .delete('/api/echo');

      expect(response.status).toBeGreaterThanOrEqual(400);
    });
  });

  describe('Content Type Handling', () => {
    it('should accept application/json content type', async () => {
      const response = await request(app)
        .post('/api/echo')
        .send({ message: 'json test' })
        .set('Content-Type', 'application/json');

      expect(response.status).toBe(200);
    });

    it('should handle missing content type header', async () => {
      const response = await request(app)
        .post('/api/echo')
        .send({ message: 'no content type' });

      expect(response.status).toBeGreaterThanOrEqual(200);
    });
  });

  describe('Response Headers', () => {
    it('should return JSON content type', async () => {
      const response = await request(app)
        .get('/api/echo')
        .query({ message: 'test' });

      expect(response.headers['content-type']).toMatch(/application\/json/);
    });

    it('should include appropriate headers in response', async () => {
      const response = await request(app)
        .get('/api/echo')
        .query({ message: 'test' });

      expect(response.headers).toHaveProperty('content-type');
    });
  });

  describe('Performance and Load', () => {
    it('should handle rapid successive requests', async () => {
      const requests = Array(10).fill(null).map((_, i) =>
        request(app)
          .get('/api/echo')
          .query({ message: `test${i}` })
      );

      const responses = await Promise.all(requests);

      responses.forEach((response, i) => {
        expect(response.status).toBe(200);
        expect(response.body.data.message).toBe(`test${i}`);
      });
    });

    it('should respond within reasonable time', async () => {
      const start = Date.now();
      await request(app)
        .get('/api/echo')
        .query({ message: 'performance test' });
      const duration = Date.now() - start;

      expect(duration).toBeLessThan(1000);
    });
  });
});
