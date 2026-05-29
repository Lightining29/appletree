const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb+srv://brayw433:Manish333@cluster0.gmw98.mongodb.net/appletree';
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 4000, // Timeout after 4s
    });
    isConnected = true;
    console.log('✔ MongoDB Connected Successfully.');
  } catch (err) {
    isConnected = false;
    console.warn('\n===============================================================');
    console.warn('⚠ WARNING: MongoDB connection failed. Database is offline.');
    console.warn(`Error: ${err.message}`);
    console.warn('AppleTree backend is falling back to IN-MEMORY DATABASE mode.');
    console.warn('All form submissions will be saved in-memory for this session.');
    console.warn('===============================================================\n');
  }
};

const getDbStatus = () => {
  return isConnected && mongoose.connection.readyState === 1;
};

module.exports = { connectDB, getDbStatus };
