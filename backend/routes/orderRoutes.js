import express from 'express';
import Order from '../models/Order.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

router.post('/', protect, async (req, res) => {
  const order = await Order.create({ ...req.body, orderId: `ORD-${Date.now()}` });
  res.status(201).json(order);
});

router.put('/:id', protect, async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(order);
});

export default router;