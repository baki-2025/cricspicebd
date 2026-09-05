import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MiniScorecard.css';

const formatBadgeClass = (format) => {
  if (!format) return 'badge-upcoming';
  const f = format.toLowerCase();
  if (f.includes('test')) return 'badge-test';
  if (f.includes('odi')) return 'badge-odi';
  if (f.includes('t20')) return 'badge-t20';
  if (f.includes('t10')) return 'badge-t10';
  return 'badge-upcoming';
};

const MiniScorecard = ({ match }) => {
  const navigate = useNavigate();

  return (
    <div
      className="mini-scorecard glass-panel"
      onClick={() => navigate(`/match/${match.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/match/${match.id}`)}
    >
      <div className="sc-header">
        <span className="sc-series">{match.series}</span>
        <div className="sc-badges">
          {match.isLive && <span className="live-badge">Live</span>}
          <span className={`badge ${formatBadgeClass(match.matchFormat)}`}>
            {match.matchFormat}
          </span>
        </div>
      </div>

      <div className="sc-teams">
        <div className={`sc-team-row ${match.isLive ? 'batting' : ''}`}>
          <div className="sc-team-info">
            <div className="sc-team-flag">
              {(match.team1?.shortName || match.team1?.name || 'T1').substring(0, 3).toUpperCase()}
            </div>
            <span className="sc-team-name">{match.team1?.shortName || match.team1?.name}</span>
          </div>
          <div className="sc-score-block">
            {match.team1?.score && match.team1.score !== '-' ? (
              <>
                <span className="sc-runs score-font">{match.team1.score}</span>
                {match.team1?.overs && <span className="sc-overs">({match.team1.overs} ov)</span>}
              </>
            ) : (
              <span className="sc-yet-to-bat">—</span>
            )}
          </div>
        </div>

        <div className="sc-divider" />

        <div className="sc-team-row">
          <div className="sc-team-info">
            <div className="sc-team-flag sc-team-flag-2">
              {(match.team2?.shortName || match.team2?.name || 'T2').substring(0, 3).toUpperCase()}
            </div>
            <span className="sc-team-name">{match.team2?.shortName || match.team2?.name}</span>
          </div>
          <div className="sc-score-block">
            {match.team2?.score && match.team2.score !== '-' ? (
              <>
                <span className="sc-runs score-font">{match.team2.score}</span>
                {match.team2?.overs && <span className="sc-overs">({match.team2.overs} ov)</span>}
              </>
            ) : (
              <span className="sc-yet-to-bat">—</span>
            )}
          </div>
        </div>
      </div>

      <div className="sc-footer">
        <p className="sc-status">{match.status}</p>
        <svg className="sc-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </div>
  );
};

export default MiniScorecard;
