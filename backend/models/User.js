import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Super Admin', 'Store Manager', 'Cashier', 'Inventory Staff'], default: 'Cashier' },
  phone: String,
  avatar: String,
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  rememberMe: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('User', userSchema);