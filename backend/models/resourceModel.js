import mongoose from 'mongoose';

const ResourceSchema = new mongoose.Schema({
  externalId: String,
  title: String,
  description: String,
  thumbnail: String,
  url: String,
  category: { type: String, enum: ['video', 'book', 'notes'], required: true }, 
}, { timestamps: true });


export default mongoose.model('Resource', ResourceSchema);