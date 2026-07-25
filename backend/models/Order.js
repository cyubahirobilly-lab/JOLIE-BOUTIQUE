import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: String,
  items: [{ name: String, quantity: Number, price: Number }],
  total: Number,
  status: { type: String, enum: ['Pending', 'Completed', 'Cancelled', 'Returned'], default: 'Pending' },
  paymentMethod: String,
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);