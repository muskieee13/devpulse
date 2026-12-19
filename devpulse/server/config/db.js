import mongoose from 'mongoose';

/**
 * Connects to MongoDB using the provided connection string.
 * Exits the process on failure so misconfigured environments fail fast.
 */
export const connectDB = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  const conn = await mongoose.connect(mongoUri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
};
