import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000, // fail fast, don't hang
    });
    console.log(`[Database] ✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[Database] Connection failed. Error ${error} `);
  };
}
