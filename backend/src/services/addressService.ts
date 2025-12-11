import TrieSearch from 'trie-search';
import { Address } from '../types/address';
import * as fs from 'fs';
import * as path from 'path';
import logger from '../utils/logger';

class AddressService {
  private trie: TrieSearch<Address>;
  private addresses: Address[];
  private readonly MIN_QUERY_LENGTH = 3;
  private readonly MAX_RESULTS = 20;

  constructor() {
    const dataPath = path.join(__dirname, '../adresses.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    this.addresses = JSON.parse(rawData) as Address[];
    this.trie = new TrieSearch<Address>([
      'street',
      'city',
      'municipality',
      'district'
    ], {
      min: this.MIN_QUERY_LENGTH,
      indexField: undefined,
      splitOnRegEx: /[\s,-]/g,
      ignoreCase: true
    });

    this.initializeIndex();
    logger.info(`Initialized address service with ${this.addresses.length} addresses`);
  }

  private initializeIndex(): void {
    try {
      this.trie.addAll(this.addresses);
      logger.info('Address index built successfully');
    } catch (error) {
      logger.error('Failed to build address index', error);
      throw error;
    }
  }

  search(query: string): Address[] {
    if (!query || query.length < this.MIN_QUERY_LENGTH) {
      logger.debug(`Query too short: "${query}" (min length: ${this.MIN_QUERY_LENGTH})`);
      return [];
    }

    try {
      const normalizedQuery = query.trim().toLowerCase();
      const results = this.trie.search(normalizedQuery);
      
      // Limit results and remove duplicates based on a combination of fields
      const uniqueResults = this.removeDuplicates(results);
      const limitedResults = uniqueResults.slice(0, this.MAX_RESULTS);

      logger.debug(`Search for "${query}" returned ${limitedResults.length} results`);
      return limitedResults;
    } catch (error) {
      logger.error(`Error during search for query: "${query}"`, error);
      throw error;
    }
  }

  private removeDuplicates(addresses: Address[]): Address[] {
    const seen = new Set<string>();
    return addresses.filter(addr => {
      // Create a unique key based on street, postNumber, and city
      const key = `${addr.street}|${addr.postNumber}|${addr.city}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  getStats(): { totalAddresses: number } {
    return {
      totalAddresses: this.addresses.length
    };
  }
}

// Singleton instance
export const addressService = new AddressService();
export default addressService;
