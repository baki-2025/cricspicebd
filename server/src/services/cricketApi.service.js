const axios = require('axios');
const NodeCache = require('node-cache');
require('dotenv').config();

const API_KEY = process.env.API_KEY;
const API_HOST = process.env.API_HOST;
const BASE_URL = `https://${API_HOST}`;

// Initialize cache: 60 seconds default TTL, check every 120 seconds
const cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-rapidapi-key': API_KEY,
    'x-rapidapi-host': API_HOST
  },
  timeout: 10000 // 10 second timeout
});

const getLiveMatches = async () => {
  const cacheKey = 'live_matches';
  const cachedData = cache.get(cacheKey);
  
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get('/matches/v1/live');
    const matches = [];
    if (response.data && response.data.typeMatches) {
      response.data.typeMatches.forEach(typeMatch => {
        if (typeMatch.seriesMatches) {
          typeMatch.seriesMatches.forEach(seriesMatch => {
            if (seriesMatch.seriesAdWrapper && seriesMatch.seriesAdWrapper.matches) {
              seriesMatch.seriesAdWrapper.matches.forEach(match => {
                const info = match.matchInfo;
                const score = match.matchScore;
                matches.push({
                  id: info.matchId,
                  series: info.seriesName,
                  matchFormat: info.matchFormat,
                  isLive: info.state === 'In Progress' || info.state === 'L' || info.state === 'Live',
                  team1: {
                    name: info.team1.teamName,
                    shortName: info.team1.teamSName,
                    imageId: info.team1.imageId,
                    score: score?.team1Score?.inngs1?.runs !== undefined ? `${score.team1Score.inngs1.runs}/${score.team1Score.inngs1.wickets}` : '-',
                    overs: score?.team1Score?.inngs1?.overs || ''
                  },
                  team2: {
                    name: info.team2.teamName,
                    shortName: info.team2.teamSName,
                    imageId: info.team2.imageId,
                    score: score?.team2Score?.inngs1?.runs !== undefined ? `${score.team2Score.inngs1.runs}/${score.team2Score.inngs1.wickets}` : '-',
                    overs: score?.team2Score?.inngs1?.overs || ''
                  },
                  status: info.status,
                  venue: info.venueInfo?.ground || '',
                  startTime: info.startDate
                });
              });
            }
          });
        }
      });
    }
    cache.set(cacheKey, matches, 30);
    return matches;
  } catch (error) {
    console.error('getLiveMatches error:', error.message);
    return cachedData || [];
  }
};

const getUpcomingMatches = async () => {
  const cacheKey = 'upcoming_matches';
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get('/matches/v1/upcoming');
    const matches = [];
    if (response.data && response.data.typeMatches) {
      response.data.typeMatches.forEach(typeMatch => {
        if (typeMatch.seriesMatches) {
          typeMatch.seriesMatches.forEach(seriesMatch => {
            if (seriesMatch.seriesAdWrapper && seriesMatch.seriesAdWrapper.matches) {
              seriesMatch.seriesAdWrapper.matches.slice(0, 5).forEach(match => {
                const info = match.matchInfo;
                matches.push({
                  id: info.matchId,
                  series: info.seriesName,
                  matchFormat: info.matchFormat,
                  team1: { name: info.team1.teamName, shortName: info.team1.teamSName, imageId: info.team1.imageId },
                  team2: { name: info.team2.teamName, shortName: info.team2.teamSName, imageId: info.team2.imageId },
                  status: info.status,
                  startTime: info.startDate
                });
              });
            }
          });
        }
      });
    }
    cache.set(cacheKey, matches.slice(0, 10), 300);
    return matches.slice(0, 10);
  } catch (error) {
    console.error('getUpcomingMatches error:', error.message);
    return cachedData || [];
  }
};

const getMatchInfo = async (matchId) => {
  const cacheKey = `match_info_${matchId}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/mcenter/v1/${matchId}`);
    const info = response.data.matchInfo;
    const data = {
      id: info.matchId,
      series: info.seriesName,
      seriesId: info.seriesId,
      team1: info.team1.teamName,
      team1ShortName: info.team1.teamSName,
      team1ImageId: info.team1.imageId,
      team2: info.team2.teamName,
      team2ShortName: info.team2.teamSName,
      team2ImageId: info.team2.imageId,
      status: info.status,
      matchFormat: info.matchFormat,
      isLive: info.state === 'In Progress' || info.state === 'L' || info.state === 'Live',
      venue: info.venueInfo?.ground || '',
      city: info.venueInfo?.city || '',
      country: info.venueInfo?.country || '',
      toss: info.tossResults ? `${info.tossResults.tossWinnerName} won the toss and chose to ${info.tossResults.decision}` : '',
      umpire1: info.umpire1?.name || '',
      umpire2: info.umpire2?.name || '',
      tvUmpire: info.umpire3?.name || '',
      matchReferee: info.referee?.name || '',
      startDate: info.startDate,
      endDate: info.endDate,
      state: info.state
    };
    cache.set(cacheKey, data, 60);
    return data;
  } catch (error) {
    console.error('getMatchInfo error:', error.message);
    throw error;
  }
};

const getScorecard = async (matchId) => {
  const cacheKey = `scorecard_${matchId}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/mcenter/v1/${matchId}/scard`);
    cache.set(cacheKey, response.data, 30);
    return response.data;
  } catch (error) {
    console.error('getScorecard error:', error.message);
    throw error;
  }
};

const getMatchCommentary = async (matchId) => {
  const cacheKey = `comm_${matchId}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/mcenter/v1/${matchId}/comm`);
    cache.set(cacheKey, response.data, 20);
    return response.data;
  } catch (error) {
    console.error('getMatchCommentary error:', error.message);
    throw error;
  }
};

const getSquads = async (matchId) => {
  const cacheKey = `squads_${matchId}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/mcenter/v1/${matchId}/hscard`);
    cache.set(cacheKey, response.data, 3600);
    return response.data;
  } catch (error) {
    // Try alternative endpoint
    try {
      const response2 = await apiClient.get(`/mcenter/v1/${matchId}/scard`);
      const data = response2.data;
      cache.set(cacheKey, data, 3600);
      return data;
    } catch (e) {
      console.error('getSquads error:', error.message);
      return cachedData || null;
    }
  }
};

const getNews = async () => {
  const cacheKey = 'news_index';
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get('/news/v1/index');
    const stories = response.data.storyList || [];
    cache.set(cacheKey, stories, 600);
    return stories;
  } catch (error) {
    console.error('getNews error:', error.message);
    return cachedData || [];
  }
};

const getRankings = async (format = 'test') => {
  const cacheKey = `rankings_${format}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/stats/v1/rankings/teams?formatType=${format}`);
    const ranks = response.data.rank || [];
    cache.set(cacheKey, ranks, 3600);
    return ranks;
  } catch (error) {
    console.error('getRankings error:', error.message);
    return cachedData || [];
  }
};

const getPlayerRankings = async (category = 'batsmen', format = 'test') => {
  const cacheKey = `player_rankings_${category}_${format}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/stats/v1/rankings/${category}?formatType=${format}`);
    const ranks = response.data.rank || [];
    cache.set(cacheKey, ranks, 3600);
    return ranks;
  } catch (error) {
    console.error('getPlayerRankings error:', error.message);
    return cachedData || [];
  }
};

const getSeriesList = async (type = 'international') => {
  const cacheKey = `series_list_${type}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/series/v1/${type}`);
    const list = response.data.seriesMapProto || [];
    cache.set(cacheKey, list, 3600);
    return list;
  } catch (error) {
    console.error('getSeriesList error:', error.message);
    return cachedData || [];
  }
};

const getSeriesById = async (seriesId) => {
  const cacheKey = `series_detail_${seriesId}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/series/v1/${seriesId}/matches`);
    cache.set(cacheKey, response.data, 3600);
    return response.data;
  } catch (error) {
    console.error('getSeriesById error:', error.message);
    return cachedData || null;
  }
};

const getTeamsList = async (type = 'international') => {
  const cacheKey = `teams_list_${type}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/teams/v1/${type}`);
    const list = response.data.teamList || [];
    cache.set(cacheKey, list, 86400);
    return list;
  } catch (error) {
    console.error('getTeamsList error:', error.message);
    return cachedData || [];
  }
};

const getTeamById = async (teamId) => {
  const cacheKey = `team_detail_${teamId}`;
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get(`/teams/v1/${teamId}/players`);
    cache.set(cacheKey, response.data, 86400);
    return response.data;
  } catch (error) {
    console.error('getTeamById error:', error.message);
    return cachedData || null;
  }
};

const getVideos = async () => {
  const cacheKey = 'videos_list';
  const cachedData = cache.get(cacheKey);
  if (cachedData) return cachedData;

  try {
    const response = await apiClient.get('/videos/v1/list');
    const list = response.data.videoList || [];
    cache.set(cacheKey, list, 1800);
    return list;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.log('Video endpoint not supported by this API provider');
      return [];
    }
    console.error('getVideos error:', error.message);
    return cachedData || [];
  }
};

module.exports = {
  getLiveMatches,
  getUpcomingMatches,
  getMatchInfo,
  getScorecard,
  getMatchCommentary,
  getSquads,
  getNews,
  getRankings,
  getPlayerRankings,
  getSeriesList,
  getSeriesById,
  getTeamsList,
  getTeamById,
  getVideos
};