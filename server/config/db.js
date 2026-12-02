const mongoose = require('mongoose');

let dbConnected = false;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('[DB] MONGODB_URI is not set. Running in fallback read-only seed mode.');
    dbConnected = false;
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    dbConnected = true;
    console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    dbConnected = false;
    console.warn(`[DB] MongoDB connection failed (${error.message}). Falling back to built-in portfolio seed data for public reads.`);
    return false;
  }
};

const isDbConnected = () => dbConnected && mongoose.connection.readyState === 1;

module.exports = { connectDB, isDbConnected };
