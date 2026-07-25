import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  category: { type: String, required: true },
  brand: String,
  sku: String,
  barcode: String,
  size: { type: String, enum: ['XS', 'S', 'M', 'L', 'XL'] },
  color: String,
  material: String,
  sellingPrice: { type: Number, required: true },
  purchasePrice: Number,
  quantity: { type: Number, default: 0 },
  images: [String],
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  addedAt: { type: Date, default: Date.now },
  lowStockAlert: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Product', productSchema);