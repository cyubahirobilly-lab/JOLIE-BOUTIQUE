import express from 'express';
import Product from '../models/Product.js';
import Inventory from '../models/Inventory.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const products = [];

router.get('/', protect, async (req, res) => {
  res.json(products);
});

router.post('/', protect, async (req, res) => {
  const product = {
    _id: `prod-${Date.now()}`,
    ...req.body,
    productId: `PRD-${Date.now()}`,
    quantity: req.body.quantity || 0,
    status: req.body.status || 'Active',
  };
  products.push(product);
  res.status(201).json(product);
});

router.put('/:id', protect, async (req, res) => {
  const index = products.findIndex((item) => item._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
});

router.delete('/:id', protect, async (req, res) => {
  const index = products.findIndex((item) => item._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  products.splice(index, 1);
  res.json({ message: 'Product deleted' });
});

export default router;