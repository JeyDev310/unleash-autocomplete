import request from 'supertest';
import app from '../../server';

describe('Search Routes', () => {
  describe('GET /search/:query', () => {
    it('should return 200 and array of results for valid query', async () => {
      const response = await request(app)
        .get('/search/rod')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      if (response.body.length > 0) {
        expect(response.body[0]).toHaveProperty('city');
        expect(response.body[0]).toHaveProperty('street');
        expect(response.body[0]).toHaveProperty('postNumber');
      }
    });

    it('should return empty array for short queries', async () => {
      const response = await request(app)
        .get('/search/ab')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(0);
    });

    it('should handle URL encoded queries', async () => {
      const response = await request(app)
        .get('/search/%C3%B8sten')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should limit results to 20', async () => {
      const response = await request(app)
        .get('/search/oslo')
        .expect(200);

      expect(response.body.length).toBeLessThanOrEqual(20);
    });

    it('should return 404 for invalid routes', async () => {
      await request(app)
        .get('/invalid')
        .expect(404);
    });
  });

  describe('GET /health', () => {
    it('should return 200 and health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('totalAddresses');
    });
  });
});
