import express from 'express';
import Supplier from '../models/Supplier.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.json(suppliers);
});

router.post('/', protect, async (req, res) => {
  const supplier = await Supplier.create(req.body);
  res.status(201).json(supplier);
});

router.put('/:id', protect, async (req, res) => {
  const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(supplier);
});

router.delete('/:id', protect, async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.json({ message: 'Supplier deleted' });
});

export default router;