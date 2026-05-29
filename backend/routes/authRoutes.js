const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { getDbStatus } = require('../db');
const { auth } = require('../middleware/authMiddleware');

// In-memory store fallback for offline mode
let memoryUsers = [
  {
    _id: "mem_user_admin",
    name: "Admin User",
    email: "admin@appletree.com",
    password: "admin", // Plaintext for easy fallback login, otherwise we hash
    role: "admin",
    createdAt: new Date()
  },
  {
    _id: "mem_user_regular",
    name: "Regular User",
    email: "user@gmail.com",
    password: "user",
    role: "user",
    createdAt: new Date()
  }
];

// Helper to sign JWT
const signToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET || 'appletree_secret', { expiresIn: '24h' });
};

// @route   POST api/auth/signup
// @desc    Register a user
// @access  Public
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide all required fields' });
    }

    const assignedRole = role === 'admin' ? 'admin' : 'user';

    if (getDbStatus()) {
      let user = await User.findOne({ email });
      if (user) {
        return res.status(400).json({ success: false, error: 'User already exists with this email' });
      }

      user = new User({ name, email, password, role: assignedRole });

      // Hash password
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);

      await user.save();

      const payload = { user: { id: user._id, role: user.role, email: user.email } };
      const token = signToken(payload);

      return res.status(201).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } else {
      const userExists = memoryUsers.some(u => u.email === email);
      if (userExists) {
        return res.status(400).json({ success: false, error: 'User already exists with this email' });
      }

      // Hash password for in-memory if needed, but plaintext is fine for quick fallbacks
      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = {
        _id: 'mem_user_' + Math.random().toString(36).substr(2, 9),
        name,
        email,
        password: hashedPassword,
        role: assignedRole,
        createdAt: new Date()
      };

      memoryUsers.push(newUser);

      const token = `mock_token_${assignedRole}_${email}`;
      return res.status(201).json({
        success: true,
        token,
        user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role },
        source: 'memory'
      });
    }
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide email and password' });
    }

    if (getDbStatus()) {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ success: false, error: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ success: false, error: 'Invalid credentials' });
      }

      const payload = { user: { id: user._id, role: user.role, email: user.email } };
      const token = signToken(payload);

      return res.status(200).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } else {
      const user = memoryUsers.find(u => u.email === email);
      if (!user) {
        return res.status(400).json({ success: false, error: 'Invalid credentials' });
      }

      // Check match (both hashed check and plaintext check for default admin)
      let isMatch = false;
      if (user.password === password) {
        isMatch = true;
      } else {
        isMatch = await bcrypt.compare(password, user.password).catch(() => false);
      }

      if (!isMatch) {
        return res.status(400).json({ success: false, error: 'Invalid credentials' });
      }

      const token = `mock_token_${user.role}_${email}`;
      return res.status(200).json({
        success: true,
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
        source: 'memory'
      });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   GET api/auth/me
// @desc    Get current user details
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    if (getDbStatus()) {
      const user = await User.findById(req.user.id).select('-password');
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
      return res.status(200).json({ success: true, user });
    } else {
      const user = memoryUsers.find(u => u.email === req.user.email);
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
      const { password, ...userWithoutPassword } = user;
      return res.status(200).json({ success: true, user: userWithoutPassword, source: 'memory' });
    }
  } catch (err) {
    console.error('Auth check error:', err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

module.exports = router;
