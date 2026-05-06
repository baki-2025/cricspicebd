const cricketService = require('../services/cricketApi.service');

const getLiveMatches = async (req, res) => {
  try {
    const data = await cricketService.getLiveMatches();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch matches' });
  }
};

module.exports = { getLiveMatches };