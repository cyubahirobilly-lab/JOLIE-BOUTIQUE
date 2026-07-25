import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  customerId: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  phone: String,
  email: String,
  address: String,
  purchaseHistory: [{ type: String }],
  loyaltyPoints: { type: Number, default: 0 },
  vip: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Customer', customerSchema);