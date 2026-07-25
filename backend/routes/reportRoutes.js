import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/summary', protect, async (req, res) => {
  res.json({
    revenue: 1250000,
    monthlyRevenue: 320000,
    orders: 84,
    customers: 126,
    products: 58,
    lowStock: 7,
  });
});

export default router;