import axios from 'axios';

// Accepts either a v3 API key or a v4 "Read Access Token" (starts with "eyJ").
// Any key placed here ships in the client bundle and is visible to users.
const apiKey = (import.meta.env.VITE_TMDB_API_KEY || '').trim();
const isBearer = apiKey.startsWith('eyJ');

export const hasTmdbKey = apiKey.length > 0;

export const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  timeout: 10000,
  headers: isBearer ? { Authorization: `Bearer ${apiKey}` } : undefined,
  params: isBearer ? { language: 'en-US' } : { api_key: apiKey, language: 'en-US' },
});
