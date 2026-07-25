import express from 'express';
import Notification from '../models/Notification.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  const notifications = await Notification.find().sort({ createdAt: -1 });
  res.json(notifications);
});

router.post('/', protect, async (req, res) => {
  const notification = await Notification.create(req.body);
  res.status(201).json(notification);
});

export default router;