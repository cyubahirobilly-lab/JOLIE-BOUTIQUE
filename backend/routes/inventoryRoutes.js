import express from 'express';
import Inventory from '../models/Inventory.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  const inventory = await Inventory.find().sort({ createdAt: -1 });
  res.json(inventory);
});

router.post('/adjust', protect, async (req, res) => {
  const { productId, quantity, note } = req.body;
  const item = await Inventory.findOne({ productId });
  if (!item) return res.status(404).json({ message: 'Inventory item not found' });
  item.quantity += quantity;
  item.status = item.quantity > 10 ? 'Available' : item.quantity > 0 ? 'Low Stock' : 'Unavailable';
  item.logs.push(note || 'Adjusted');
  await item.save();
  res.json(item);
});

export default router;