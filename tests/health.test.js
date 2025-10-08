// File: tests/health.test.js
// Generated: 2025-10-08 11:28:36 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_gfu68v5dlkqo


const app = require('../src/app');


const request = require('supertest');

describe('Health Check Endpoint', () => {
  describe('GET /health', () => {
    it('should return 200 status code', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
    });

    it('should return success response with correct structure', async () => {
      const response = await request(app).get('/health');

      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('message');
      expect(response.body.success).toBe(true);
    });

    it('should return status as healthy', async () => {
      const response = await request(app).get('/health');

      expect(response.body.data).toHaveProperty('status');
      expect(response.body.data.status).toBe('healthy');
    });

    it('should return timestamp in response', async () => {
      const response = await request(app).get('/health');

      expect(response.body.data).toHaveProperty('timestamp');
      expect(typeof response.body.data.timestamp).toBe('string');
      expect(new Date(response.body.data.timestamp).toString()).not.toBe('Invalid Date');
    });

    it('should return uptime in response', async () => {
      const response = await request(app).get('/health');

      expect(response.body.data).toHaveProperty('uptime');
      expect(typeof response.body.data.uptime).toBe('number');
      expect(response.body.data.uptime).toBeGreaterThanOrEqual(0);
    });

    it('should return correct content-type header', async () => {
      const response = await request(app).get('/health');

      expect(response.headers['content-type']).toMatch(/application\/json/);
    });

    it('should handle multiple concurrent requests', async () => {
      const requests = Array(10).fill(null).map(() => request(app).get('/health'));
      const responses = await Promise.all(requests);

      responses.forEach(response => {
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.status).toBe('healthy');
      });
    });

    it('should return consistent response format', async () => {
      const response1 = await request(app).get('/health');
      const response2 = await request(app).get('/health');

      expect(Object.keys(response1.body).sort()).toEqual(Object.keys(response2.body).sort());
      expect(Object.keys(response1.body.data).sort()).toEqual(Object.keys(response2.body.data).sort());
    });

    it('should have uptime increase over time', async () => {
      const response1 = await request(app).get('/health');
      const uptime1 = response1.body.data.uptime;

      await new Promise(resolve => setTimeout(resolve, 100));

      const response2 = await request(app).get('/health');
      const uptime2 = response2.body.data.uptime;

      expect(uptime2).toBeGreaterThanOrEqual(uptime1);
    });
  });

  describe('GET /health - Error Scenarios', () => {
    it('should handle invalid query parameters gracefully', async () => {
      const response = await request(app).get('/health?invalid=param');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should not accept POST requests', async () => {
      const response = await request(app).post('/health');

      expect(response.status).not.toBe(200);
    });

    it('should not accept PUT requests', async () => {
      const response = await request(app).put('/health');

      expect(response.status).not.toBe(200);
    });

    it('should not accept DELETE requests', async () => {
      const response = await request(app).delete('/health');

      expect(response.status).not.toBe(200);
    });
  });

  describe('GET /health - Performance', () => {
    it('should respond within acceptable time limit', async () => {
      const startTime = Date.now();
      await request(app).get('/health');
      const endTime = Date.now();
      const responseTime = endTime - startTime;

      expect(responseTime).toBeLessThan(1000);
    });

    it('should handle rapid sequential requests', async () => {
      const responses = [];
      for (let i = 0; i < 5; i++) {
        const response = await request(app).get('/health');
        responses.push(response);
      }

      responses.forEach(response => {
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
      });
    });
  });
});
