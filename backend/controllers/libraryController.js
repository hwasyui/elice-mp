import Resource from '../models/resourceModel.js';
import SavedResource from '../models/savedResourceModel.js';
import User from '../models/userModel.js';

async function updateUserStreakAndBadge(user) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streakCount = user.streakCount || 0;
  let badge = user.badge || 'Novice';
  let lastSavedDay = user.lastSavedDay ? new Date(user.lastSavedDay) : null;
  if (!lastSavedDay) {
    streakCount = 1;
  } else {
    lastSavedDay.setHours(0, 0, 0, 0);
    const diff = (today - lastSavedDay) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      streakCount += 1;
    } else if (diff > 1) {
      streakCount = 1;
    }
  }
  if (streakCount >= 28) badge = 'King';
  else if (streakCount >= 21) badge = 'Knight';
  else if (streakCount >= 14) badge = 'Warrior';
  else badge = 'Novice';

  await User.findByIdAndUpdate(user._id, { streakCount, lastSavedDay: today, badge });
}

export async function saveToLibrary(req, res) {
  const user = req.user;
  const { resourceId, tags, notes, category } = req.body;

  if (!resourceId || !category) {
    return res.status(400).json({ message: 'resourceId and category required.' });
  }

  const resource = await Resource.findById(resourceId);
  if (!resource) {
    return res.status(404).json({ message: 'Resource not found.' });
  }

  const saved = new SavedResource({
    user: user._id,
    resource: resource._id,
    tags,
    notes,
    createdAt: new Date()
  });

  await saved.save();
  await updateUserStreakAndBadge(user);

  res.status(201).json({ message: 'Saved to library.', item: saved });
}

export async function getSavedResource(req, res) {
  const user = req.user;
  const { id } = req.params;
  const saved = await SavedResource.findOne({ _id: id, user: user._id }).populate('resource');
  if (!saved) return res.status(404).json({ message: 'Saved resource not found' });
  res.json({ item: saved });
}

export async function listLibrary(req, res) {
  const user = req.user;
  const { tags, category, userId } = req.query;

  let filter = {};
  if (userId && user.role === 'admin') {
    filter.user = userId;
  } else {
    filter.user = user._id;
  }
  if (tags) {
    const tagsArr = Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim());
    filter.tags = { $in: tagsArr };
  }
  if (category) {
    filter.category = category;
  }

  const items = await SavedResource.find(filter).populate('resource').lean();
  const total = items.length;
  const completed = items.filter(i => i.status === 'completed').length;
  const inProgress = items.filter(i => i.status === 'in_progress').length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  res.json({ total, completed, inProgress, percent, items });
}

export const updateSaved = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, tags, notes } = req.body;

    const savedResource = await SavedResource.findById(id);
    if (!savedResource) {
      return res.status(404).json({ message: 'Saved resource not found' });
    }

    if (status) savedResource.status = status;
    if (tags) savedResource.tags = tags;
    if (notes) savedResource.notes = notes;
    savedResource.updatedAt = Date.now();

    await savedResource.save();

    if (status === 'completed') {
      await updateStreakAndBadge(savedResource.user);
    }

    res.json(savedResource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export async function removeSaved(req, res) {
  const user = req.user;
  const id = req.params.id;
  const removed = await SavedResource.findOneAndDelete({ _id: id, user: user._id });
  if (!removed) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
}
