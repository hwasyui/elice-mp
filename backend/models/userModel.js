import mongoose from 'mongoose';

const { Schema } = mongoose;

const ProfileSchema = new Schema({
  fullname: { type: String },
  username: { type: String, index: true },
  avatar: { type: Buffer },
  topicsOfInterest: [{ type: String }],
 streakCount: { type: Number, default: 0 },
    lastSavedDay: { type: Date },
    badge: { type: String, default: 'Novice' },
});

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  username: { type: String },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
export default User;