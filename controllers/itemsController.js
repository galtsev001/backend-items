const itemsService = require('../services/itemsService');
const { asyncHandler } = require('../utils/errorHandler');

class ItemsController {
  getAllItems = asyncHandler(async (req, res) => {
    const items = itemsService.getAll();
    res.json(items);
  }, 'getAllItems');

  getItemById = asyncHandler(async (req, res) => {
    const item = itemsService.getById(req.params.id);
    res.json(item);
  }, 'getItemById');

  createItem = asyncHandler(async (req, res) => {
    const newItem = itemsService.create(req.body);
    res.status(201).json(newItem);
  }, 'createItem');

  updateItem = asyncHandler(async (req, res) => {
    const updatedItem = itemsService.update(req.params.id, req.body);
    res.json(updatedItem);
  }, 'updateItem');

  deleteItem = asyncHandler(async (req, res) => {
    const deletedItem = itemsService.delete(req.params.id);
    res.json({ message: 'Item deleted', item: deletedItem });
  }, 'deleteItem');

  batchOperations = asyncHandler(async (req, res) => {
    const { operations } = req.body;
    
    if (!Array.isArray(operations)) {
      return res.status(400).json({ error: 'Operations must be an array' });
    }

    const { results, errors } = itemsService.processBatch(operations);
    
    res.json({
      success: errors.length === 0,
      results,
      errors: errors.length > 0 ? errors : undefined
    });
  }, 'batchOperations');
}

module.exports = new ItemsController();