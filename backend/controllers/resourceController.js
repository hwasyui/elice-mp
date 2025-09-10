import Resource from '../models/resourceModel.js';
import { searchYouTube, searchGoogleBooks, callGemini } from '../utils/externalApis.js';

export async function searchResources(req, res) {
  const { q, limit } = req.query;
  const [yt, books] = await Promise.all([
    searchYouTube(q, limit),
    searchGoogleBooks(q, limit)
  ]);
  const results = [...yt, ...books];

  const mapped = [];
  for (const item of results) {
    let resource = await Resource.findOne({ externalId: item.externalId, category: item.category });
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
    mapped.push({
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
  res.json({ results: mapped });
}

export const generateNotes = async (req, res, next) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ message: 'Query is required.' });

    const prompt = `Buatkan ringkasan materi belajar yang mudah dipahami tentang ${query}`;
    const notes = await callGemini(prompt);

    res.json({ notes });
  } catch (err) {
    next(err);
  }
};