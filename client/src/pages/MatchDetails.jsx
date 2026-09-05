import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import FullScorecard from '../components/matches/FullScorecard';
import Commentary from '../components/matches/Commentary';
import { SkeletonScorecard } from '../components/common/Skeleton';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import './MatchDetails.css';

const API = 'http://localhost:5000/api/matches';

const tabs = [
  { id: 'commentary', label: 'Commentary', icon: '📢' },
  { id: 'scorecard', label: 'Scorecard', icon: '📊' },
  { id: 'squads', label: 'Squads', icon: '👥' },
  { id: 'info', label: 'Match Info', icon: 'ℹ️' },
];

const InfoRow = ({ label, value }) => {
  if (!value) return null;
  return (
    <div className="info-row">
      <span className="info-label">{label}</span>
      <span className="info-value">{value}</span>
    </div>
  );
};

const SquadsTab = ({ matchId }) => {
  const [squadData, setSquadData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/${matchId}/squads`)
      .then(r => setSquadData(r.data))
      .catch(() => setSquadData(null))
      .finally(() => setLoading(false));
  }, [matchId]);

  if (loading) return <SkeletonScorecard />;
  if (!squadData) return (
    <div className="glass-panel tab-panel empty-state">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
      <h3>Squad data unavailable</h3>
      <p>Squad information is not available for this match.</p>
    </div>
  );

  // Try to extract player lists from scorecard-like structure
  const innings = squadData?.scoreCard || [];
  const teams = {};
  innings.forEach(inn => {
    const teamName = inn.batTeamDetails?.batTeamName;
    if (teamName && inn.batTeamDetails?.batsmenData) {
      teams[teamName] = teams[teamName] || [];
      Object.values(inn.batTeamDetails.batsmenData).forEach(p => {
        if (!teams[teamName].find(x => x.name === p.batName)) {
          teams[teamName].push({ name: p.batName });
        }
      });
    }
  });

  return (
    <div className="squads-container">
      {Object.entries(teams).map(([teamName, players]) => (
        <div key={teamName} className="squad-card glass-panel">
          <h3 className="squad-team-name">{teamName}</h3>
          <div className="squad-players">
            {players.map((p, i) => (
              <div key={i} className="squad-player">
                <div className="player-avatar">{p.name?.charAt(0) || '?'}</div>
                <span className="player-name">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      {Object.keys(teams).length === 0 && (
        <div className="glass-panel tab-panel empty-state">
          <h3>Squads coming soon</h3>
          <p>Player information will be available once the match starts.</p>
        </div>
      )}
    </div>
  );
};

const MatchDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('commentary');
  const [matchData, setMatchData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMatchDetails = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      const response = await axios.get(`${API}/${id}`);
      setMatchData(response.data);
    } catch (error) {
      console.error('Error fetching match details:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchMatchDetails(true);
    const intervalId = setInterval(() => fetchMatchDetails(false), 60000);
    return () => clearInterval(intervalId);
  }, [fetchMatchDetails]);

  const renderTabContent = () => {
    if (loading) return <SkeletonScorecard />;
    switch (activeTab) {
      case 'commentary': return <Commentary matchId={id} />;
      case 'scorecard': return <FullScorecard matchId={id} />;
      case 'squads': return <SquadsTab matchId={id} />;
      case 'info':
        return (
          <div className="glass-panel tab-panel match-info-panel">
            <h3 className="info-section-title">Match Details</h3>
            <InfoRow label="Series" value={matchData?.series} />
            <InfoRow label="Format" value={matchData?.matchFormat} />
            <InfoRow label="Status" value={matchData?.status} />
            <div className="info-divider" />
            <h3 className="info-section-title">Venue</h3>
            <InfoRow label="Ground" value={matchData?.venue} />
            <InfoRow label="City" value={matchData?.city} />
            <InfoRow label="Country" value={matchData?.country} />
            <div className="info-divider" />
            <h3 className="info-section-title">Toss</h3>
            <InfoRow label="Result" value={matchData?.toss} />
            <div className="info-divider" />
            <h3 className="info-section-title">Officials</h3>
            <InfoRow label="Umpire 1" value={matchData?.umpire1} />
            <InfoRow label="Umpire 2" value={matchData?.umpire2} />
            <InfoRow label="TV Umpire" value={matchData?.tvUmpire} />
            <InfoRow label="Match Referee" value={matchData?.matchReferee} />
          </div>
        );
      default: return null;
    }
  };

  return (
    <motion.div
      className="match-details-page app-container"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Back Nav */}
      <div className="match-nav">
        <button className="back-btn" onClick={() => navigate('/')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        {matchData?.isLive && (
          <div className="live-indicator">
            <span className="live-badge">Live</span>
            <span className="live-hint">Auto-updating every 60s</span>
          </div>
        )}
      </div>

      {/* Match Header */}
      <div className="match-header glass-panel">
        <div className="match-header-meta">
          <span className="match-series-label">{loading ? '…' : matchData?.series}</span>
          {matchData?.matchFormat && (
            <span className={`badge ${matchData.matchFormat?.toLowerCase().includes('test') ? 'badge-test' : matchData.matchFormat?.toLowerCase().includes('odi') ? 'badge-odi' : 'badge-t20'}`}>
              {matchData.matchFormat}
            </span>
          )}
        </div>

        <div className="match-teams-header">
          <div className="match-team-block">
            <div className="match-team-flag match-team-flag-1">
              {(matchData?.team1ShortName || matchData?.team1 || 'T1').substring(0, 3).toUpperCase()}
            </div>
            <h2 className="match-team-name">{loading ? '—' : matchData?.team1}</h2>
          </div>
          <div className="match-header-center">
            <span className="match-header-vs">VS</span>
            {loading && <div className="skeleton" style={{width:'80px',height:'12px',borderRadius:'4px',margin:'8px auto 0'}} />}
          </div>
          <div className="match-team-block match-team-block-right">
            <div className="match-team-flag match-team-flag-2">
              {(matchData?.team2ShortName || matchData?.team2 || 'T2').substring(0, 3).toUpperCase()}
            </div>
            <h2 className="match-team-name">{loading ? '—' : matchData?.team2}</h2>
          </div>
        </div>

        <p className="match-status-text">{loading ? 'Loading match status…' : matchData?.status}</p>
        {matchData?.venue && (
          <p className="match-venue-text">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{display:'inline',marginRight:'4px'}}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {matchData.venue}{matchData.city ? `, ${matchData.city}` : ''}
          </p>
        )}
      </div>

      {/* Tabs */}
      <div className="tabs-wrapper">
        <div className="tabs-bar glass-panel">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.label}
              {activeTab === tab.id && (
                <motion.div layoutId="tab-underline" className="tab-underline" />
              )}
            </button>
          ))}
        </div>

        <div className="tab-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default MatchDetails;