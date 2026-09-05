import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// 🏏 Live matches
export const getLiveMatches = () => API.get('/matches/live');

// 🧾 Match details (scorecard)
export const getMatchDetails = (id) =>
  API.get(`/matches/${id}`);

// 💬 Commentary
export const getCommentary = (id) =>
  API.get(`/matches/${id}/commentary`);