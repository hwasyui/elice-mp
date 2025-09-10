import mongoose from 'mongoose';

const SavedResourceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
  tags: [String],
  notes: String,
  status: { type: String, enum: ['saved', 'in progress', 'completed'], default: 'saved' }, 
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now } 
}, { timestamps: true });

export default mongoose.model('SavedResource', SavedResourceSchema);