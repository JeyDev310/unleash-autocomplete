import addressService from '../addressService';
import { Address } from '../../types/address';

describe('AddressService', () => {
  describe('search', () => {
    it('should return empty array for queries shorter than 3 characters', () => {
      expect(addressService.search('')).toEqual([]);
      expect(addressService.search('ab')).toEqual([]);
    });

    it('should return results for valid queries', () => {
      const results = addressService.search('rod');
      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results.length).toBeLessThanOrEqual(20);
    });

    it('should limit results to 20', () => {
      // Search for a common term that likely returns many results
      const results = addressService.search('oslo');
      expect(results.length).toBeLessThanOrEqual(20);
    });

    it('should return results with correct structure', () => {
      const results = addressService.search('rod');
      if (results.length > 0) {
        const result = results[0];
        expect(result).toHaveProperty('city');
        expect(result).toHaveProperty('street');
        expect(result).toHaveProperty('postNumber');
        expect(result).toHaveProperty('municipality');
        expect(result).toHaveProperty('county');
        expect(result).toHaveProperty('type');
        expect(result).toHaveProperty('typeCode');
      }
    });

    it('should handle special characters in query', () => {
      const results = addressService.search('østen');
      expect(Array.isArray(results)).toBe(true);
    });

    it('should be case insensitive', () => {
      const resultsLower = addressService.search('rod');
      const resultsUpper = addressService.search('ROD');
      expect(resultsLower.length).toBe(resultsUpper.length);
    });

    it('should remove duplicates', () => {
      const results = addressService.search('postboks');
      const uniqueKeys = new Set(
        results.map(r => `${r.street}|${r.postNumber}|${r.city}`)
      );
      expect(uniqueKeys.size).toBe(results.length);
    });
  });

  describe('getStats', () => {
    it('should return statistics', () => {
      const stats = addressService.getStats();
      expect(stats).toHaveProperty('totalAddresses');
      expect(stats.totalAddresses).toBeGreaterThan(0);
    });
  });
});
