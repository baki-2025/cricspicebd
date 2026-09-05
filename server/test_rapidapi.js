require('dotenv').config();
const axios = require('axios');

async function testApi() {
  const options = {
    method: 'GET',
    url: 'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live',
    headers: {
      'x-rapidapi-key': process.env.API_KEY,
      'x-rapidapi-host': process.env.API_HOST
    }
  };

  try {
    const response = await axios.request(options);
    console.log('API Status:', response.status);
    
    if (response.data && response.data.typeMatches && response.data.typeMatches.length > 0) {
        console.log('Found matches:', response.data.typeMatches.length);
        
        let matchId;
        for (const type of response.data.typeMatches) {
            for (const series of type.seriesMatches || []) {
                if (series.seriesAdWrapper?.matches?.[0]?.matchInfo?.matchId) {
                    matchId = series.seriesAdWrapper.matches[0].matchInfo.matchId;
                    break;
                }
            }
            if (matchId) break;
        }

        console.log('\nMatch ID for test:', matchId);
        
        if (matchId) {
            const scardOptions = {
                method: 'GET',
                url: `https://cricbuzz-cricket.p.rapidapi.com/mcenter/v1/${matchId}/scard`,
                headers: {
                  'x-rapidapi-key': process.env.API_KEY,
                  'x-rapidapi-host': process.env.API_HOST
                }
            };
            const scardRes = await axios.request(scardOptions);
            console.log('\nScorecard Status:', scardRes.status);
        }
    } else {
        console.log('No live matches found in response (204).');
    }

    // Test News
    console.log('\n--- Testing News ---');
    const newsOptions = {
        method: 'GET',
        url: 'https://cricbuzz-cricket.p.rapidapi.com/news/v1/index',
        headers: {
          'x-rapidapi-key': process.env.API_KEY,
          'x-rapidapi-host': process.env.API_HOST
        }
    };
    const newsRes = await axios.request(newsOptions);
    console.log('News Status:', newsRes.status);
    if (newsRes.data && newsRes.data.storyList) {
        console.log('Found stories:', newsRes.data.storyList.length);
        console.log('First story:', newsRes.data.storyList[0].story?.hline || newsRes.data.storyList[0].hline);
    }

    // Test Rankings
    console.log('\n--- Testing Rankings ---');
    const rankOptions = {
        method: 'GET',
        url: 'https://cricbuzz-cricket.p.rapidapi.com/stats/v1/rankings/teams?formatType=test',
        headers: {
          'x-rapidapi-key': process.env.API_KEY,
          'x-rapidapi-host': process.env.API_HOST
        }
    };
    const rankRes = await axios.request(rankOptions);
    console.log('Rankings Status:', rankRes.status);
    if (rankRes.data && rankRes.data.rank) {
        console.log('Found ranks:', rankRes.data.rank.length);
        console.log('Top rank:', rankRes.data.rank[0].name);
    }

  } catch (error) {
    console.error('API Error:', error.response ? error.response.data : error.message);
  }
}

testApi();
