const express = require('express');
const router = express.Router();
const { 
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
} = require('../controllers/match.controller');

router.get('/live', getLiveMatches);
router.get('/upcoming', getUpcomingMatches);
router.get('/news', getNews);
router.get('/videos', getVideos);
router.get('/series', getSeriesList);
router.get('/series/:id', getSeriesById);
router.get('/teams', getTeamsList);
router.get('/teams/:id', getTeamById);
router.get('/rankings', getRankings);
router.get('/rankings/players', getPlayerRankings);
router.get('/:id/scorecard', getScorecard);
router.get('/:id/commentary', getCommentary);
router.get('/:id/squads', getSquads);
router.get('/:id', getMatchInfo);

module.exports = router;