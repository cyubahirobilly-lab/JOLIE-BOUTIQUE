import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  productId: { type: String, required: true },
  productName: String,
  quantity: { type: Number, default: 0 },
  status: { type: String, enum: ['Available', 'Low Stock', 'Unavailable'], default: 'Available' },
  lastUpdated: { type: Date, default: Date.now },
  logs: [{ type: String }],
}, { timestamps: true });

export default mongoose.model('Inventory', inventorySchema);