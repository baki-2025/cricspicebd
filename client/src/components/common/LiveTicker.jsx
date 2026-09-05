import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LiveTicker.css';

const LiveTicker = () => {
  const [matches, setMatches] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLive = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/matches/live');
        if (res.data && res.data.length > 0) {
          setMatches(res.data);
        }
      } catch {}
    };
    fetchLive();
    const interval = setInterval(fetchLive, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!matches || matches.length === 0) return null;

  // Duplicate for seamless loop
  const items = [...matches, ...matches];

  return (
    <div className="live-ticker-bar">
      <div className="ticker-label">
        <span className="ticker-dot" />
        LIVE
      </div>
      <div className="ticker-track-wrapper">
        <div className="ticker-track" style={{ '--item-count': items.length }}>
          {items.map((match, i) => (
            <button
              key={i}
              className="ticker-item"
              onClick={() => navigate(`/match/${match.id}`)}
            >
              <span className="ticker-teams">
                <strong>{match.team1?.shortName || match.team1?.name}</strong>
                {match.team1?.score && match.team1.score !== '-' && (
                  <span className="ticker-score">{match.team1.score}</span>
                )}
              </span>
              <span className="ticker-vs">vs</span>
              <span className="ticker-teams">
                <strong>{match.team2?.shortName || match.team2?.name}</strong>
                {match.team2?.score && match.team2.score !== '-' && (
                  <span className="ticker-score">{match.team2.score}</span>
                )}
              </span>
              {match.isLive && <span className="ticker-live-dot" />}
              <span className="ticker-divider">|</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveTicker;
