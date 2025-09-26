const Logger = require('../utils/logger');
const { AppError } = require('../utils/errorHandler');
const { getItems } = require('../utils/createItems');

class ItemsService {
  constructor() {
    this.items = getItems();
  }

  getAll() {
    Logger.info('Getting all items', { count: this.items.length });
    return this.items;
  }

  getById(id) {
    const item = this.items.find(i => i.id === parseInt(id));
    if (!item) {
      throw new AppError('Item not found', 404);
    }
    Logger.info('Getting item by ID', { id, item });
    return item;
  }

  create(itemData) {
    this.validateItemData(itemData);
    
    const newItem = {
      id: this.generateId(),
      name: itemData.name,
      note: itemData.note || ''
    };

    this.items.push(newItem);
    Logger.info('Item created', newItem);
    return newItem;
  }

  update(id, itemData) {
    this.validateItemData(itemData);
    
    const itemIndex = this.items.findIndex(i => i.id === parseInt(id));
    if (itemIndex === -1) {
      throw new AppError('Item not found', 404);
    }

    this.items[itemIndex] = {
      id: parseInt(id),
      name: itemData.name,
      note: itemData.note || ''
    };

    Logger.info('Item updated', this.items[itemIndex]);
    return this.items[itemIndex];
  }

  delete(id) {
    const itemIndex = this.items.findIndex(i => i.id === parseInt(id));
    if (itemIndex === -1) {
      throw new AppError('Item not found', 404);
    }

    const deletedItem = this.items.splice(itemIndex, 1)[0];
    Logger.info('Item deleted', deletedItem);
    return deletedItem;
  }

  processBatch(operations) {
    const results = [];
    const errors = [];

    operations.forEach((operation, index) => {
      try {
        const result = this.processSingleOperation(operation, index);
        if (result) results.push(result);
      } catch (error) {
        errors.push({
          index,
          error: error.message,
          operation: operation.type
        });
      }
    });

    Logger.info('Batch processing completed', {
      totalOperations: operations.length,
      successful: results.length,
      failed: errors.length
    });

    return { results, errors };
  }

  processSingleOperation(operation, index) {
    const { type, data, id } = operation;

    switch (type) {
      case 'create':
        return {
          index,
          type: 'create',
          result: this.create(data)
        };

      case 'update':
        if (!id) throw new AppError('ID is required for update operation');
        return {
          index,
          type: 'update',
          result: this.update(id, data)
        };

      case 'delete':
        if (!id) throw new AppError('ID is required for delete operation');
        return {
          index,
          type: 'delete',
          result: this.delete(id)
        };

      default:
        throw new AppError(`Unknown operation type: ${type}`);
    }
  }

  validateItemData(itemData) {
    if (!itemData || !itemData.name) {
      throw new AppError('Name is required', 400);
    }
  }

  generateId() {
    return this.items.length > 0 ? Math.max(...this.items.map(i => i.id)) + 1 : 1;
  }
}

module.exports = new ItemsService();