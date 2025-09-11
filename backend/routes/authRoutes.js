// backend/routes/authRoutes.js

const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();
const User = require('../models/userModel');

// Signup Route
router.post('/signup', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed', error: err.message });
  }
});

const jwt = require('jsonwebtoken');

// Login Route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.status(200).json({ message: 'Login successful', token });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

// Admin Login Route
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // For simplicity, admin users are identified by a specific email or role
    // You can enhance this by adding a role field in the User model
    if (email !== process.env.ADMIN_EMAIL) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'Admin user not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid admin credentials' });

    const token = jwt.sign({ id: user._id, email: user.email, role: 'admin' }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.status(200).json({ message: 'Admin login successful', token });
  } catch (err) {
    res.status(500).json({ message: 'Admin login failed', error: err.message });
  }
});

module.exports = router;
