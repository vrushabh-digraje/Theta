import dns from 'dns';
import mongoose from 'mongoose';

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoURI =
    process.env.MONGO_URI ||
    process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/theta_db';

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`[MongoDB] Connected successfully to: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    // Fallback for Windows/local resolvers that block SRV DNS lookups for mongodb+srv://
    if (mongoURI.startsWith('mongodb+srv://') && error.message?.includes('querySrv')) {
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        const conn = await mongoose.connect(mongoURI);
        console.log(`[MongoDB] Connected successfully (via fallback DNS) to: ${conn.connection.host}/${conn.connection.name}`);
        return conn;
      } catch (retryError) {
        console.error(`[MongoDB] Connection error: ${retryError.message}`);
        return null;
      }
    }

    console.error(`[MongoDB] Connection error: ${error.message}`);
    // Non-fatal in dev mode: server continues so static fallback functions if Mongo is down
    return null;
  }
};
