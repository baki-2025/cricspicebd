import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FullScorecard.css';

const FullScorecard = ({ matchId }) => {
  const [scorecardData, setScorecardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScorecard = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/matches/${matchId}/scorecard`);
        setScorecardData(response.data.scoreCard || []);
      } catch (error) {
        console.error("Error fetching scorecard:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchScorecard();
  }, [matchId]);

  if (loading) return <div className="glass-panel tab-content-panel">Loading scorecard...</div>;
  if (!scorecardData || scorecardData.length === 0) return <div className="glass-panel tab-content-panel">Scorecard not available yet.</div>;

  return (
    <div className="glass-panel tab-content-panel full-scorecard">
      {scorecardData.map((innings, idx) => (
        <div key={idx} className="innings-container" style={{ marginBottom: idx < scorecardData.length - 1 ? '2rem' : 0 }}>
          <h3 className="innings-title">
            {innings.batTeamName} Innings 
            <span className="innings-score">{innings.score}/{innings.wickets} ({innings.overs} Ov)</span>
          </h3>
          
          <div className="score-table-wrapper">
            <table className="score-table">
              <thead>
                <tr>
                  <th>Batter</th>
                  <th></th>
                  <th>R</th>
                  <th>B</th>
                  <th>4s</th>
                  <th>6s</th>
                  <th>SR</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(innings.batTeamDetails.batsmenData || {}).map((batter, bIdx) => (
                  <tr key={bIdx} className={batter.outDesc === 'batting' ? 'not-out' : ''}>
                    <td className="player-name">{batter.batName}</td>
                    <td className="dismissal">{batter.outDesc}</td>
                    <td>{batter.runs}</td>
                    <td>{batter.balls}</td>
                    <td>{batter.fours}</td>
                    <td>{batter.sixes}</td>
                    <td>{batter.strikeRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bowling-table-wrapper" style={{ marginTop: '1rem' }}>
            <table className="score-table">
              <thead>
                <tr>
                  <th>Bowler</th>
                  <th>O</th>
                  <th>M</th>
                  <th>R</th>
                  <th>W</th>
                  <th>ECON</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(innings.bowlTeamDetails.bowlersData || {}).map((bowler, bwIdx) => (
                  <tr key={bwIdx}>
                    <td className="player-name">{bowler.bowlName}</td>
                    <td>{bowler.overs}</td>
                    <td>{bowler.maidens}</td>
                    <td>{bowler.runs}</td>
                    <td>{bowler.wickets}</td>
                    <td>{bowler.economy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FullScorecard;
