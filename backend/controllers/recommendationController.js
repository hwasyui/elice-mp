import SavedResource from '../models/savedResourceModel.js';
import Resource from '../models/resourceModel.js';
import { searchYouTube, searchGoogleBooks } from '../utils/externalApis.js';

export async function getRecommendations(req, res) {
  const user = req.user;
  const saved = await SavedResource.find({ user: user._id }).populate('resource');

  const keywords = new Set();
  for (const s of saved) {
    if (s.tags && s.tags.length) s.tags.forEach(t => keywords.add(t));
    if (s.category) keywords.add(s.category);
    if (s.resource && s.resource.title) {
      s.resource.title.split(/\s+/).slice(0,5).forEach(w => { if (w.length>3) keywords.add(w.replace(/[.,!?]/g,'')); });
    }
  }

  const profileTopics = (user.profile && user.profile.topicsOfInterest) || [];
  profileTopics.forEach(t => keywords.add(t));

  const kwArray = Array.from(keywords).slice(0,5);
  if (kwArray.length === 0) return res.json({ recommendations: [] });

  const q = kwArray.join(' ');
  const [yt, books] = await Promise.all([
    searchYouTube(q, 5),
    searchGoogleBooks(q, 5)
  ]);

  const combined = [...yt, ...books];
  const recommendations = [];
  for (const item of combined) {
    let resource = await Resource.findOne({ externalId: item.externalId, category: item.source === 'youtube' ? 'video' : 'book' });
    if (!resource) {
      resource = await Resource.create({
        externalId: item.externalId,
        title: item.title,
        description: item.description,
        thumbnail: item.thumbnail,
        url: item.url,
        category: item.source === 'youtube' ? 'video' : 'book'
      });
    }
    recommendations.push({
      resourceId: resource._id,
      resourceInfo: {
        externalId: resource.externalId,
        title: resource.title,
        description: resource.description,
        thumbnail: resource.thumbnail,
        url: resource.url,
        category: resource.category
      }
    });
  }

  res.json({ recommendations });
}