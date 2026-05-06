const getLiveMatches = async () => {
  return {
    matches: [
      {
        id: 1,
        team1: "Bangladesh",
        team2: "India",
        score: "BAN 120/3 (15)",
        status: "Live"
      },
      {
        id: 2,
        team1: "Australia",
        team2: "England",
        score: "AUS 250/8 (50)",
        status: "Finished"
      }
    ]
  };
};

module.exports = { getLiveMatches };