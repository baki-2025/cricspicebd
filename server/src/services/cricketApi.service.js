const axios = require('axios');

const getLiveMatches = async () => {
  try {
    const response = await axios.get(
      'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live',
      {
        headers: {
          'X-RapidAPI-Key': process.env.API_KEY,
          'X-RapidAPI-Host': 'cricbuzz-cricket.p.rapidapi.com'
        }
      }
    );

    // Clean data for frontend
    const matches = response.data.typeMatches?.[0]?.seriesMatches?.map(series => {
      const match = series.seriesAdWrapper?.matches?.[0];
      return {
        id: match?.matchInfo?.matchId,
        team1: match?.matchInfo?.team1?.teamName,
        team2: match?.matchInfo?.team2?.teamName,
        status: match?.matchInfo?.status,
        score: match?.matchScore?.team1Score?.inngs1?.runs
          ? `${match.matchScore.team1Score.inngs1.runs}/${match.matchScore.team1Score.inngs1.wickets}`
          : "N/A"
      };
    }).filter(Boolean);

    return { matches };

  } catch (error) {
    console.error(error.message);
    return { matches: [] };
  }
};

module.exports = { getLiveMatches };