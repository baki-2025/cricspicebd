const cricketService = require('../services/cricketApi.service');

const getLiveMatches = async (req, res) => {
  try {
    const data = await cricketService.getLiveMatches();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch matches' });
  }
};

const getUpcomingMatches = async (req, res) => {
  try {
    const data = await cricketService.getUpcomingMatches();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch upcoming matches' });
  }
};

const getMatchInfo = async (req, res) => {
  try {
    const data = await cricketService.getMatchInfo(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch match info' });
  }
};

const getScorecard = async (req, res) => {
  try {
    const data = await cricketService.getScorecard(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch scorecard' });
  }
};

const getCommentary = async (req, res) => {
  try {
    const data = await cricketService.getMatchCommentary(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch commentary' });
  }
};

const getSquads = async (req, res) => {
  try {
    const data = await cricketService.getSquads(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch squads' });
  }
};

const getNews = async (req, res) => {
  try {
    const data = await cricketService.getNews();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch news' });
  }
};

const getRankings = async (req, res) => {
  try {
    const data = await cricketService.getRankings(req.query.format || 'test');
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch rankings' });
  }
};

const getPlayerRankings = async (req, res) => {
  try {
    const { category, format } = req.query;
    const data = await cricketService.getPlayerRankings(category || 'batsmen', format || 'test');
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch player rankings' });
  }
};

const getSeriesList = async (req, res) => {
  try {
    const data = await cricketService.getSeriesList(req.query.type || 'international');
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch series list' });
  }
};

const getSeriesById = async (req, res) => {
  try {
    const data = await cricketService.getSeriesById(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch series detail' });
  }
};

const getTeamsList = async (req, res) => {
  try {
    const data = await cricketService.getTeamsList(req.query.type || 'international');
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch teams list' });
  }
};

const getTeamById = async (req, res) => {
  try {
    const data = await cricketService.getTeamById(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch team detail' });
  }
};

const getVideos = async (req, res) => {
  try {
    const data = await cricketService.getVideos();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch videos' });
  }
};

module.exports = {
  getLiveMatches,
  getUpcomingMatches,
  getMatchInfo,
  getScorecard,
  getCommentary,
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