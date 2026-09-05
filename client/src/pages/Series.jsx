import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import './Series.css';

const API = 'http://localhost:5000/api/matches';

const formatBadges = (name = '') => {
  const badges = [];
  if (name.toLowerCase().includes('test')) badges.push({ label: 'TEST', cls: 'badge-test' });
  if (name.toLowerCase().includes('odi')) badges.push({ label: 'ODI', cls: 'badge-odi' });
  if (name.toLowerCase().includes('t20') || name.toLowerCase().includes('twenty')) badges.push({ label: 'T20', cls: 'badge-t20' });
  if (name.toLowerCase().includes('women') || name.toLowerCase().includes("women's")) badges.push({ label: 'WOMEN', cls: 'badge-women' });
  return badges;
};

const Series = () => {
  const [seriesMap, setSeriesMap] = useState([]);
  const [type, setType] = useState('international');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSeries = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API}/series?type=${type}`);
        setSeriesMap(res.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchSeries();
  }, [type]);

  const types = [
    { id: 'international', label: '🌍 International' },
    { id: 'league', label: '🏆 T20 Leagues' },
    { id: 'domestic', label: '🏡 Domestic' },
    { id: 'women', label: '👩 Women' },
  ];

  return (
    <motion.div
      className="series-page app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="page-header glass-panel">
        <div>
          <h1 className="page-title">Cricket Series</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
            International and domestic cricket tournaments
          </p>
        </div>
        <div className="filter-tabs">
          {types.map(t => (
            <button
              key={t.id}
              className={`filter-tab ${type === t.id ? 'active' : ''}`}
              onClick={() => setType(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="series-skeleton-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
              <div className="skeleton" style={{ height: '16px', width: '70%', borderRadius: '6px', marginBottom: '12px' }} />
              <div className="skeleton" style={{ height: '12px', width: '50%', borderRadius: '6px' }} />
            </div>
          ))}
        </div>
      ) : seriesMap.length > 0 ? (
        seriesMap.map((monthGroup, gi) => {
          const flat = monthGroup.series || [];
          if (!flat.length) return null;
          return (
            <div key={gi} className="series-month-group">
              <h2 className="series-month-header">{monthGroup.date || monthGroup.month}</h2>
              <div className="series-cards-grid">
                {flat.map((s, i) => {
                  const badges = formatBadges(s.name);
                  return (
                    <motion.div
                      key={i}
                      className="series-card glass-card"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      onClick={() => navigate(`/series/${s.id}`)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="sc-top">
                        <div className="sc-icon">🏏</div>
                        <div className="sc-badges">
                          {badges.map((b, bi) => (
                            <span key={bi} className={`badge ${b.cls}`}>{b.label}</span>
                          ))}
                          {badges.length === 0 && <span className="badge badge-upcoming">Series</span>}
                        </div>
                      </div>
                      <h3 className="sc-name">{s.name}</h3>
                      {(s.startDt || s.endDt) && (
                        <p className="sc-dates">
                          {s.startDt && new Date(parseInt(s.startDt)).toLocaleDateString('en-GB', { day:'numeric', month:'short' })}
                          {s.endDt && ` — ${new Date(parseInt(s.endDt)).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })}`}
                        </p>
                      )}
                      <div className="sc-footer-row">
                        <span className="sc-view-link">View matches →</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })
      ) : (
        <div className="empty-state glass-panel" style={{ marginTop: '24px' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4">
            <circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/>
          </svg>
          <h3>No series found</h3>
          <p>No series available for this category right now.</p>
        </div>
      )}
    </motion.div>
  );
};

export default Series;
