import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/userModel.js';
import multer from 'multer';
import SavedResource from '../models/savedResourceModel.js';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

const upload = multer({ storage: multer.memoryStorage() });

export async function signup(req, res) {
  const { email, password, username } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ error: 'Email already registered.' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    email,
    password: hashedPassword,
    username
  });

  await user.save();

  const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

  res.status(201).json({
    token,
    user: {
      email: user.email,
      username: user.username
    }
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

  res.json({
    token,
    user: {
      email: user.email,
      username: user.username
    }
  });
}

export async function me(req, res) {
  const user = req.user;
  res.json({ id: user._id, email: user.email, profile: user.profile });
}

export const updateProfile = async (req, res) => {
  const { fullname, username, topicsOfInterest } = req.body;
  const avatar = req.file;

  const update = {};
  if (fullname !== undefined) update['profile.fullname'] = fullname;
  if (username !== undefined) update['profile.username'] = username;
  if (topicsOfInterest !== undefined) update['profile.topicsOfInterest'] = topicsOfInterest.split(',').map(t => t.trim());
  if (avatar) update['profile.avatar'] = avatar.buffer; 

  try {
    const userId = req.user.id; 

    const user = await User.findByIdAndUpdate(userId, { $set: update }, { new: true });
    res.json({ message: 'Profile updated', user });
  } catch (e) {
    next(e);
  }
};

export const deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user.id;
    await SavedResource.deleteMany({ user: userId });
    await User.findByIdAndDelete(userId);
    res.json({ message: 'Account deleted' });
  } catch (e) {
    next(e);
  }
};