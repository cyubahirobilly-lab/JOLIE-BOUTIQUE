import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jolie-boutique');
  const admin = await User.findOne({ email: 'admin@jolie.com' });
  if (!admin) {
    await User.create({
      fullName: 'Admin User',
      email: 'admin@jolie.com',
      password: await bcrypt.hash('password123', 10),
      role: 'Super Admin',
    });
  }

  const employee = await User.findOne({ email: 'employee@jolie.com' });
  if (!employee) {
    await User.create({
      fullName: 'Employee User',
      email: 'employee@jolie.com',
      password: await bcrypt.hash('password123', 10),
      role: 'Inventory Staff',
    });
  }
  console.log('Seed complete');
  process.exit(0);
};

run();