const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env') });
const { connectDB, getDbStatus } = require('./db');
const contactRoutes = require('./routes/contactRoutes');
const careerRoutes = require('./routes/careerRoutes');
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Seeding function for demo accounts in MongoDB
const seedDefaultUsers = async () => {
  try {
    if (!getDbStatus()) return; // skip if database is offline

    const adminExists = await User.findOne({ email: 'admin@appletree.com' });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin', salt);
      const admin = new User({
        name: 'Admin User',
        email: 'admin@appletree.com',
        password: hashedPassword,
        role: 'admin'
      });
      await admin.save();
      console.log('✔ Seeded default admin (admin@appletree.com / admin) to MongoDB.');
    }

    const userExists = await User.findOne({ email: 'user@gmail.com' });
    if (!userExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('user', salt);
      const user = new User({
        name: 'Regular User',
        email: 'user@gmail.com',
        password: hashedPassword,
        role: 'user'
      });
      await user.save();
      console.log('✔ Seeded default user (user@gmail.com / user) to MongoDB.');
    }
  } catch (err) {
    console.error('Error seeding default users:', err);
  }
};

// Connect Database
connectDB().then(() => {
  seedDefaultUsers();
});

// API Routes
app.use('/api/contacts', contactRoutes);
app.use('/api/careers', careerRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);

// Health Check / System Status API
app.get('/api/status', (req, res) => {
  const dbConnected = getDbStatus();
  res.json({
    status: 'online',
    database: dbConnected ? 'connected' : 'in-memory-fallback',
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Root Route
app.get('/', (req, res) => {
  res.send('AppleTree Infotech API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(`🚀 AppleTree Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  console.log(`📡 Status Endpoint: http://localhost:${PORT}/api/status`);
  console.log(`====================================================`);
});
