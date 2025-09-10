import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

export default function connectDB() {
  if (!MONGO_URI) {
    console.error('MONGO_URI missing in environment');
    process.exit(1);
  }
  mongoose.connect(MONGO_URI, { dbName: 'learnsphere' })
    .then(() => console.log('MongoDB connected'))
    .catch(err => {
      console.error('MongoDB connection error', err);
      process.exit(1);
    });
}