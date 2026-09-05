import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SkeletonRankingRow } from '../components/common/Skeleton';
import './Stats.css';

const API = 'http://localhost:5000/api/matches';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="ct-label">{label}</p>
        <p className="ct-value">{payload[0].value} {payload[0].dataKey === 'rating' ? 'rating' : 'pts'}</p>
      </div>
    );
  }
  return null;
};

const Stats = () => {
  const [activeTab, setActiveTab] = useState('teams');
  const [format, setFormat] = useState('test');
  const [category, setCategory] = useState('batsmen');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const url = activeTab === 'teams'
          ? `${API}/rankings?format=${format}`
          : `${API}/rankings/players?category=${category}&format=${format}`;
        const res = await axios.get(url);
        setData(res.data || []);
      } catch (e) {
        console.error(e);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [activeTab, format, category]);

  const formats = ['test', 'odi', 't20'];
  const categories = ['batsmen', 'bowlers', 'allrounders'];

  const chartData = data.slice(0, 8).map(r => ({
    name: (r.name || '').length > 10 ? (r.name || '').substring(0, 10) + '…' : (r.name || ''),
    points: parseInt(r.points) || 0,
    rating: parseInt(r.rating) || 0,
  }));

  const maxPoints = data[0] ? parseInt(data[0].points) || 1 : 1;

  const medalEmoji = (i) => {
    if (i === 0) return '🥇';
    if (i === 1) return '🥈';
    if (i === 2) return '🥉';
    return null;
  };

  return (
    <motion.div
      className="stats-page app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="page-header glass-panel">
        <div>
          <h1 className="page-title">ICC Rankings</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
            Official ICC team and player rankings
          </p>
        </div>
        <div className="stats-tab-switcher">
          {['teams', 'players'].map(t => (
            <button
              key={t}
              className={`stats-tab-btn ${activeTab === t ? 'active' : ''}`}
              onClick={() => setActiveTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="stats-filters glass-panel">
        <div className="filter-group">
          <span className="filter-label">Format</span>
          <div className="filter-tabs">
            {formats.map(f => (
              <button key={f} className={`filter-tab ${format === f ? 'active' : ''}`} onClick={() => setFormat(f)}>
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        {activeTab === 'players' && (
          <div className="filter-group">
            <span className="filter-label">Category</span>
            <div className="filter-tabs">
              {categories.map(c => (
                <button key={c} className={`filter-tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Chart */}
      {!loading && chartData.length > 0 && (
        <div className="stats-chart-panel glass-panel">
          <h3 className="chart-title">
            Top 8 {activeTab === 'teams' ? 'Teams' : category.charAt(0).toUpperCase() + category.slice(1)} — {format.toUpperCase()}
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} margin={{ top: 8, right: 16, left: -16, bottom: 8 }}>
              <XAxis dataKey="name" tick={{ fill: '#5c7498', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,230,118,0.05)' }} />
              <Bar dataKey="points" radius={[6, 6, 0, 0]} maxBarSize={48}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={index === 0 ? '#00e676' : index === 1 ? 'rgba(0,230,118,0.7)' : index === 2 ? 'rgba(0,230,118,0.5)' : 'rgba(0,230,118,0.25)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Rankings Table */}
      <div className="stats-table-panel glass-panel">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {[...Array(10)].map((_, i) => <SkeletonRankingRow key={i} />)}
            </motion.div>
          ) : data.length > 0 ? (
            <motion.div key="table" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 60 }}>Rank</th>
                    <th>{activeTab === 'teams' ? 'Team' : 'Player'}</th>
                    {activeTab === 'players' && <th>Country</th>}
                    <th style={{ textAlign: 'right' }}>Points</th>
                    <th style={{ textAlign: 'right' }}>Rating</th>
                    <th style={{ width: 120 }}>Relative</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, i) => (
                    <motion.tr
                      key={i}
                      className={`stats-row ${i < 3 ? 'podium-row' : ''}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <td>
                        <span className="rank-cell">
                          {medalEmoji(i) || (
                            <span className="rank-num">{item.rank}</span>
                          )}
                        </span>
                      </td>
                      <td>
                        <div className="name-cell">
                          <div className="name-avatar">{(item.name || '?').charAt(0)}</div>
                          <span className="name-text">{item.name}</span>
                        </div>
                      </td>
                      {activeTab === 'players' && (
                        <td className="country-cell">{item.teamName || item.country || '—'}</td>
                      )}
                      <td style={{ textAlign: 'right' }}>
                        <span className="points-cell">{item.points}</span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="rating-cell">{item.rating}</span>
                      </td>
                      <td>
                        <div className="progress-bar-wrap">
                          <div
                            className="progress-bar-fill"
                            style={{ width: `${Math.min(100, (parseInt(item.points) / maxPoints) * 100)}%` }}
                          />
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          ) : (
            <div className="empty-state" style={{ padding: '60px 24px' }}>
              <h3>No rankings data</h3>
              <p>Rankings are currently unavailable. Please try again later.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Stats;
