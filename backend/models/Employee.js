import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  position: String,
  email: String,
  phone: String,
  attendanceRecords: [{ type: String }],
  salary: Number,
  employmentStatus: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
}, { timestamps: true });

export default mongoose.model('Employee', employeeSchema);