const express = require('express');
const router = express.Router();
const { getLiveMatches } = require('../controllers/match.controller');

router.get('/live', getLiveMatches);

module.exports = router;