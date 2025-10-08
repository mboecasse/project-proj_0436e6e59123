// File: src/storage/dataStore.js
// Generated: 2025-10-08 11:26:46 UTC
// Project ID: proj_0436e6e59123
// Task ID: task_argvagzfwc44


const logger = require('../utils/logger');

class DataStore {
  constructor() {
    this.data = new Map();
    this.idCounter = 1;
    logger.info('DataStore initialized');
  }

  create(item) {
    try {
      if (!item || typeof item !== 'object') {
        const error = new Error('Invalid item: must be a non-null object');
        logger.error('DataStore create failed', { error: error.message });
        throw error;
      }

      const id = this.idCounter++;
      const timestamp = new Date().toISOString();
      const newItem = {
        id,
        ...item,
        createdAt: timestamp,
        updatedAt: timestamp
      };

      this.data.set(id, newItem);
      logger.info('Item created', { id, itemKeys: Object.keys(item) });
      return newItem;
    } catch (error) {
      logger.error('DataStore create error', { error: error.message });
      throw error;
    }
  }

  findAll() {
    try {
      const items = Array.from(this.data.values());
      logger.info('Items retrieved', { count: items.length });
      return items;
    } catch (error) {
      logger.error('DataStore findAll error', { error: error.message });
      throw error;
    }
  }

  findById(id) {
    try {
      const numericId = parseInt(id, 10);
      if (isNaN(numericId)) {
        const error = new Error('Invalid ID: must be a number');
        logger.error('DataStore findById failed', { id, error: error.message });
        throw error;
      }

      const item = this.data.get(numericId);
      if (!item) {
        logger.warn('Item not found', { id: numericId });
        return null;
      }

      logger.info('Item found', { id: numericId });
      return item;
    } catch (error) {
      logger.error('DataStore findById error', { id, error: error.message });
      throw error;
    }
  }

  update(id, updates) {
    try {
      const numericId = parseInt(id, 10);
      if (isNaN(numericId)) {
        const error = new Error('Invalid ID: must be a number');
        logger.error('DataStore update failed', { id, error: error.message });
        throw error;
      }

      if (!updates || typeof updates !== 'object') {
        const error = new Error('Invalid updates: must be a non-null object');
        logger.error('DataStore update failed', { id: numericId, error: error.message });
        throw error;
      }

      const existingItem = this.data.get(numericId);
      if (!existingItem) {
        logger.warn('Item not found for update', { id: numericId });
        return null;
      }

      const updatedItem = {
        ...existingItem,
        ...updates,
        id: numericId,
        createdAt: existingItem.createdAt,
        updatedAt: new Date().toISOString()
      };

      this.data.set(numericId, updatedItem);
      logger.info('Item updated', { id: numericId, updateKeys: Object.keys(updates) });
      return updatedItem;
    } catch (error) {
      logger.error('DataStore update error', { id, error: error.message });
      throw error;
    }
  }

  delete(id) {
    try {
      const numericId = parseInt(id, 10);
      if (isNaN(numericId)) {
        const error = new Error('Invalid ID: must be a number');
        logger.error('DataStore delete failed', { id, error: error.message });
        throw error;
      }

      const item = this.data.get(numericId);
      if (!item) {
        logger.warn('Item not found for deletion', { id: numericId });
        return false;
      }

      this.data.delete(numericId);
      logger.info('Item deleted', { id: numericId });
      return true;
    } catch (error) {
      logger.error('DataStore delete error', { id, error: error.message });
      throw error;
    }
  }

  clear() {
    try {
      const count = this.data.size;
      this.data.clear();
      this.idCounter = 1;
      logger.info('DataStore cleared', { itemsRemoved: count });
      return count;
    } catch (error) {
      logger.error('DataStore clear error', { error: error.message });
      throw error;
    }
  }

  count() {
    try {
      const count = this.data.size;
      logger.debug('DataStore count', { count });
      return count;
    } catch (error) {
      logger.error('DataStore count error', { error: error.message });
      throw error;
    }
  }
}


const dataStore = new DataStore();

module.exports = dataStore;
