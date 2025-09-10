import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function searchYouTube(q, maxResults = 5) {
  if (!GOOGLE_API_KEY) throw new Error('Google API key missing');
  const url = `https://www.googleapis.com/youtube/v3/search`;
  const params = {
    key: GOOGLE_API_KEY,
    q,
    part: 'snippet',
    type: 'video',
    maxResults
  };
  const { data } = await axios.get(url, { params });
  return (data.items || []).map(item => ({
    externalId: item.id.externalId,
    title: item.snippet.title,
    description: item.snippet.description,
    thumbnail: item.snippet.thumbnails?.default?.url,
    url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
    category: 'video'
  }));
}

export async function searchGoogleBooks(q, maxResults = 5) {
  if (!GOOGLE_API_KEY) throw new Error('Google API key missing');
  const url = `https://www.googleapis.com/books/v1/volumes`;
  const params = {
    key: GOOGLE_API_KEY,
    q,
    maxResults
  };
  const { data } = await axios.get(url, { params });
  return (data.items || []).map(item => ({
    externalId: item.id,
    title: item.volumeInfo.title,
    description: item.volumeInfo.description,
    thumbnail: item.volumeInfo.imageLinks?.thumbnail,
    url: item.volumeInfo.infoLink,
    category: 'book'
  }));
}

export const callGemini = async (prompt) => {
  if (!GEMINI_API_KEY) throw new Error('Gemini API key missing');

  const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
  const response = await axios.post(
    `${apiUrl}?key=${GEMINI_API_KEY}`,
    { contents: [{ parts: [{ text: prompt }] }] }
  );
  const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return {
    externalId: null,
    title: prompt,
    description: text,
    thumbnail: null,
    url: null,
    category: 'notes'
  };
};