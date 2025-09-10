import SavedResourceModel from '../models/savedResourceModel.js';

export async function getDashboard(req, res) {
  const user = req.user;
  const items = await SavedResourceModel.find({ user: user._id });
  const total = items.length;
  const completed = items.filter(i => i.status === 'completed').length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  res.json({
    streakCount: user.streakCount || 0,
    badge: user.badge || 'Novice',
    percentCompleted: percent,
    totalResources: total,
    completedResources: completed
  });
}