const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/beyond9to5';
  
  try {
    // Attempt standard connection first with a 3-second timeout
    console.log(`[DB] Attempting MongoDB connection to: ${mongoURI}`);
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[DB] MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.warn(`[DB] Could not connect to primary MongoDB (${err.message}).`);
    console.log('[DB] Launching embedded MongoDB Memory Server for zero-friction development...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const inMemoryUri = mongod.getUri();
      console.log(`[DB] MongoMemoryServer running at: ${inMemoryUri}`);
      
      const conn = await mongoose.connect(inMemoryUri);
      console.log(`[DB] Connected to embedded in-memory database successfully!`);
      return conn;
    } catch (memErr) {
      console.error('[DB] Failed to launch MongoDB Memory Server:', memErr.message);
      throw memErr;
    }
  }
};

module.exports = connectDB;
