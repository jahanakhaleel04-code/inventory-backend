import express from 'express';
import { createItem, getItems, updateItem, deleteItem } from '../controller/inventoryController.js';
import { validateItem,validateUpdateItem } from '../middleware/validation.js';

const router = express.Router();

router.get('/', getItems);
router.post('/',validateItem, createItem);
router.put('/:id', validateUpdateItem, updateItem);
router.delete('/:id', deleteItem);

export default router;

