// File: tests/testData.test.js
// Generated: 2025-10-08 11:28:58 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_ak1bwayrwva5


const app = require('../src/app');


const request = require('supertest');

describe('Test Data CRUD Endpoints', () => {
  let createdItemId;

  describe('POST /api/test-data', () => {
    it('should create a new test data item with valid data', async () => {
      const testData = {
        name: 'Test Item',
        value: 'Test Value',
        description: 'Test Description'
      };

      const response = await request(app)
        .post('/api/test-data')
        .send(testData)
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(testData.name);
      expect(response.body.data.value).toBe(testData.value);
      expect(response.body.data.description).toBe(testData.description);
      expect(response.body.message).toBe('Test data created successfully');

      createdItemId = response.body.data.id;
    });

    it('should return 400 when name is missing', async () => {
      const invalidData = {
        value: 'Test Value',
        description: 'Test Description'
      };

      const response = await request(app)
        .post('/api/test-data')
        .send(invalidData)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 when name is empty string', async () => {
      const invalidData = {
        name: '',
        value: 'Test Value',
        description: 'Test Description'
      };

      const response = await request(app)
        .post('/api/test-data')
        .send(invalidData)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 when value is missing', async () => {
      const invalidData = {
        name: 'Test Item',
        description: 'Test Description'
      };

      const response = await request(app)
        .post('/api/test-data')
        .send(invalidData)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });
  });

  describe('GET /api/test-data', () => {
    it('should retrieve all test data items', async () => {
      const response = await request(app)
        .get('/api/test-data')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(response.body.message).toBe('Test data retrieved successfully');
    });

    it('should return items with correct structure', async () => {
      const response = await request(app)
        .get('/api/test-data')
        .expect('Content-Type', /json/)
        .expect(200);

      const firstItem = response.body.data[0];
      expect(firstItem).toHaveProperty('id');
      expect(firstItem).toHaveProperty('name');
      expect(firstItem).toHaveProperty('value');
      expect(firstItem).toHaveProperty('description');
      expect(firstItem).toHaveProperty('createdAt');
    });
  });

  describe('GET /api/test-data/:id', () => {
    it('should retrieve a specific test data item by id', async () => {
      const response = await request(app)
        .get(`/api/test-data/${createdItemId}`)
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id', createdItemId);
      expect(response.body.data).toHaveProperty('name');
      expect(response.body.data).toHaveProperty('value');
      expect(response.body.message).toBe('Test data retrieved successfully');
    });

    it('should return 404 for non-existent id', async () => {
      const nonExistentId = '99999';

      const response = await request(app)
        .get(`/api/test-data/${nonExistentId}`)
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 for invalid id format', async () => {
      const invalidId = 'invalid-id';

      const response = await request(app)
        .get(`/api/test-data/${invalidId}`)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });
  });

  describe('PUT /api/test-data/:id', () => {
    it('should update an existing test data item', async () => {
      const updatedData = {
        name: 'Updated Test Item',
        value: 'Updated Test Value',
        description: 'Updated Test Description'
      };

      const response = await request(app)
        .put(`/api/test-data/${createdItemId}`)
        .send(updatedData)
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(createdItemId);
      expect(response.body.data.name).toBe(updatedData.name);
      expect(response.body.data.value).toBe(updatedData.value);
      expect(response.body.data.description).toBe(updatedData.description);
      expect(response.body.message).toBe('Test data updated successfully');
    });

    it('should return 404 when updating non-existent item', async () => {
      const nonExistentId = '99999';
      const updatedData = {
        name: 'Updated Test Item',
        value: 'Updated Test Value',
        description: 'Updated Test Description'
      };

      const response = await request(app)
        .put(`/api/test-data/${nonExistentId}`)
        .send(updatedData)
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 when updating with invalid data', async () => {
      const invalidData = {
        name: '',
        value: 'Updated Test Value',
        description: 'Updated Test Description'
      };

      const response = await request(app)
        .put(`/api/test-data/${createdItemId}`)
        .send(invalidData)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should allow partial updates', async () => {
      const partialUpdate = {
        name: 'Partially Updated Item'
      };

      const response = await request(app)
        .put(`/api/test-data/${createdItemId}`)
        .send(partialUpdate)
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(partialUpdate.name);
      expect(response.body.data).toHaveProperty('value');
      expect(response.body.data).toHaveProperty('description');
    });
  });

  describe('DELETE /api/test-data/:id', () => {
    it('should delete an existing test data item', async () => {
      const response = await request(app)
        .delete(`/api/test-data/${createdItemId}`)
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Test data deleted successfully');
    });

    it('should return 404 when item is already deleted', async () => {
      const response = await request(app)
        .delete(`/api/test-data/${createdItemId}`)
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 404 when deleting non-existent item', async () => {
      const nonExistentId = '99999';

      const response = await request(app)
        .delete(`/api/test-data/${nonExistentId}`)
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 for invalid id format', async () => {
      const invalidId = 'invalid-id';

      const response = await request(app)
        .delete(`/api/test-data/${invalidId}`)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBeDefined();
    });
  });

  describe('Error Handling', () => {
    it('should handle malformed JSON in request body', async () => {
      const response = await request(app)
        .post('/api/test-data')
        .set('Content-Type', 'application/json')
        .send('{"name": "Test", invalid json}')
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should handle requests with no content-type header', async () => {
      const response = await request(app)
        .post('/api/test-data')
        .send('name=Test&value=Value')
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('Input Validation Edge Cases', () => {
    it('should reject name with only whitespace', async () => {
      const invalidData = {
        name: '   ',
        value: 'Test Value',
        description: 'Test Description'
      };

      const response = await request(app)
        .post('/api/test-data')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should reject excessively long name', async () => {
      const invalidData = {
        name: 'a'.repeat(256),
        value: 'Test Value',
        description: 'Test Description'
      };

      const response = await request(app)
        .post('/api/test-data')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should accept valid data with special characters', async () => {
      const validData = {
        name: 'Test-Item_123',
        value: 'Value with spaces & symbols!',
        description: 'Description with émojis 🎉'
      };

      const response = await request(app)
        .post('/api/test-data')
        .send(validData)
        .expect(201);

      expect(response.body.success).toBe(true);

      await request(app).delete(`/api/test-data/${response.body.data.id}`);
    });
  });
});
