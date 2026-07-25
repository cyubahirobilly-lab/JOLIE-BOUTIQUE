import express from 'express';
import Employee from '../models/Employee.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  const employees = await Employee.find().sort({ createdAt: -1 });
  res.json(employees);
});

router.post('/', protect, async (req, res) => {
  const employee = await Employee.create({ ...req.body, employeeId: `EMP-${Date.now()}` });
  res.status(201).json(employee);
});

router.put('/:id', protect, async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(employee);
});

router.delete('/:id', protect, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: 'Employee deleted' });
});

export default router;