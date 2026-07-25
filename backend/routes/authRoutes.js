import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

const demoUsers = {
  'admin@jolie.com': { password: 'password123', role: 'Super Admin', fullName: 'Admin User' },
  'employee@jolie.com': { password: 'password123', role: 'Inventory Staff', fullName: 'Employee User' },
};

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const demoUser = demoUsers[email];
  if (demoUser && demoUser.password === password) {
    const token = jwt.sign({ id: email, role: demoUser.role, fullName: demoUser.fullName }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    return res.json({ token, user: { id: email, fullName: demoUser.fullName, email, role: demoUser.role } });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    return res.json({ token, user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed' });
  }
});

router.post('/register', async (req, res) => {
  const { fullName, email, password, role } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'User already exists' });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ fullName, email, password: hashed, role: role || 'Cashier' });
  res.status(201).json({ message: 'User created', user });
});

router.get('/me', async (req, res) => {
  res.json({ message: 'Auth route ready' });
});

export default router;