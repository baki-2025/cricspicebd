import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const getLiveMatches = () => API.get('/matches/live');
export const getMatchDetails = (id) =>
  API.get(`/matches/${id}`);

export const getCommentary = (id) =>
  API.get(`/matches/${id}/commentary`);