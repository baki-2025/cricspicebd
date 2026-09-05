import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { SkeletonTeamCard } from '../components/common/Skeleton';
import './Teams.css';

const API = 'http://localhost:5000/api/matches';

const TEAM_COLORS = [
  ['#00e676', '#00897b'], ['#3b82f6', '#1d4ed8'], ['#f59e0b', '#d97706'],
  ['#ef4444', '#dc2626'], ['#8b5cf6', '#7c3aed'], ['#ec4899', '#db2777'],
  ['#06b6d4', '#0891b2'], ['#10b981', '#059669'], ['#f97316', '#ea580c'],
  ['#a3e635', '#65a30d'],
];

const getTeamColor = (name = '') => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return TEAM_COLORS[Math.abs(hash) % TEAM_COLORS.length];
};

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [type, setType] = useState('international');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeams = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API}/teams?type=${type}`);
        setTeams(res.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchTeams();
  }, [type]);

  const types = [
    { id: 'international', label: '🌍 International' },
    { id: 'league', label: '🏆 Leagues' },
    { id: 'domestic', label: '🏡 Domestic' },
    { id: 'women', label: '👩 Women' },
  ];

  const filtered = teams.filter(t =>
    (t.teamName || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div
      className="teams-page app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="page-header glass-panel">
        <div>
          <h1 className="page-title">Teams</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
            Cricket teams from around the world
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end' }}>
          <div className="filter-tabs">
            {types.map(t => (
              <button
                key={t.id}
                className={`filter-tab ${type === t.id ? 'active' : ''}`}
                onClick={() => { setType(t.id); setSearch(''); }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="teams-search-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              className="teams-search"
              placeholder="Search teams..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="teams-grid">
        {loading ? (
          [...Array(12)].map((_, i) => <SkeletonTeamCard key={i} />)
        ) : filtered.length > 0 ? (
          filtered.map((team, i) => {
            const [c1, c2] = getTeamColor(team.teamName);
            const initial = (team.teamSName || team.teamName || '?').substring(0, 3).toUpperCase();
            return (
              <motion.div
                key={i}
                className="team-card glass-card"
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                onClick={() => navigate(`/teams/${team.teamId}`)}
                role="button"
                tabIndex={0}
              >
                <div
                  className="team-emblem"
                  style={{ background: `linear-gradient(135deg, ${c1}22, ${c2}11)`, border: `1px solid ${c1}33` }}
                >
                  <span className="team-emblem-text" style={{ color: c1 }}>{initial}</span>
                </div>
                <div className="team-info">
                  <h3 className="team-card-name">{team.teamName}</h3>
                  {team.teamSName && team.teamSName !== team.teamName && (
                    <span className="team-card-short">{team.teamSName}</span>
                  )}
                </div>
                <div className="team-card-action">
                  <span className="team-view-btn">View Squad →</span>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="empty-state glass-panel" style={{ gridColumn: '1/-1', marginTop: '24px' }}>
            <h3>No teams found</h3>
            <p>{search ? `No teams match "${search}". Try a different search.` : 'No teams available for this category.'}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Teams;
