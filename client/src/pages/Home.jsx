import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import MiniScorecard from '../components/matches/MiniScorecard';
import { SkeletonMatchCard, SkeletonNewsCard, SkeletonRankingRow } from '../components/common/Skeleton';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import './Home.css';

const API = 'http://localhost:5000/api/matches';

const formatBadge = (format) => {
  if (!format) return null;
  const f = format.toLowerCase();
  if (f.includes('test')) return { label: 'TEST', cls: 'badge-test' };
  if (f.includes('odi')) return { label: 'ODI', cls: 'badge-odi' };
  if (f.includes('t20')) return { label: 'T20', cls: 'badge-t20' };
  return { label: format.toUpperCase(), cls: 'badge-upcoming' };
};

const HeroMatch = ({ match }) => {
  const navigate = useNavigate();
  if (!match) return null;
  const badge = formatBadge(match.matchFormat);
  return (
    <motion.div
      className="hero-match-card glass-panel"
      onClick={() => navigate(`/match/${match.id}`)}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className="hero-match-meta">
        <span className="hero-series">{match.series}</span>
        <div className="hero-badges">
          {match.isLive && <span className="live-badge">Live</span>}
          {badge && <span className={`badge ${badge.cls}`}>{badge.label}</span>}
        </div>
      </div>
      <div className="hero-teams">
        <div className="hero-team">
          <div className="hero-team-abbr">{(match.team1?.shortName || 'T1').substring(0,3)}</div>
          <div className="hero-team-name">{match.team1?.name || match.team1?.shortName}</div>
          {match.team1?.score && match.team1.score !== '-' && (
            <div className="hero-score score-font">{match.team1.score}
              {match.team1.overs && <span className="hero-overs">{match.team1.overs} ov</span>}
            </div>
          )}
        </div>
        <div className="hero-vs">VS</div>
        <div className="hero-team hero-team-right">
          <div className="hero-team-abbr hero-team-abbr-2">{(match.team2?.shortName || 'T2').substring(0,3)}</div>
          <div className="hero-team-name">{match.team2?.name || match.team2?.shortName}</div>
          {match.team2?.score && match.team2.score !== '-' && (
            <div className="hero-score score-font">{match.team2.score}
              {match.team2.overs && <span className="hero-overs">{match.team2.overs} ov</span>}
            </div>
          )}
        </div>
      </div>
      <div className="hero-status">{match.status}</div>
      <div className="hero-cta">View Full Scorecard →</div>
    </motion.div>
  );
};

const NewsCard = ({ item }) => {
  const story = item?.story || item;
  const title = story?.hline || story?.headline || 'Cricket News';
  const intro = story?.intro || story?.body || '';
  const time = story?.pubTime ? new Date(parseInt(story.pubTime)).toLocaleDateString('en-GB', { day:'numeric', month:'short' }) : '';
  const url = story?.sourceId ? `https://www.cricbuzz.com/cricket-news/${story.sourceId}/${story.seoHeadline}` : '#';

  return (
    <a href={url} target="_blank" rel="noreferrer" className="news-card glass-card">
      <div className="news-card-body">
        <div className="news-card-meta">
          <span className="news-chip">News</span>
          {time && <span className="news-time">{time}</span>}
        </div>
        <h4 className="news-title">{title}</h4>
        <p className="news-intro">{intro}</p>
      </div>
      <div className="news-arrow">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </a>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background:'rgba(13,27,46,0.95)', border:'1px solid rgba(0,230,118,0.2)', borderRadius:'8px', padding:'8px 12px' }}>
        <p style={{ color:'#f0f6ff', fontSize:'0.8rem', fontWeight:700 }}>{label}</p>
        <p style={{ color:'#00e676', fontSize:'0.75rem' }}>{payload[0].value} pts</p>
      </div>
    );
  }
  return null;
};

const Home = () => {
  const [matches, setMatches] = useState([]);
  const [news, setNews] = useState([]);
  const [rankings, setRankings] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [rankFormat, setRankFormat] = useState('test');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      const [matchRes, newsRes, rankRes, upcomingRes] = await Promise.allSettled([
        axios.get(`${API}/live`),
        axios.get(`${API}/news`),
        axios.get(`${API}/rankings?format=${rankFormat}`),
        axios.get(`${API}/upcoming`),
      ]);

      if (matchRes.status === 'fulfilled') setMatches(matchRes.value.data || []);
      if (newsRes.status === 'fulfilled') setNews((newsRes.value.data || []).slice(0, 8));
      if (rankRes.status === 'fulfilled') setRankings((rankRes.value.data || []).slice(0, 10));
      if (upcomingRes.status === 'fulfilled') setUpcoming((upcomingRes.value.data || []).slice(0, 5));
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('Home fetch error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [rankFormat]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Auto-refresh every 60s
  useEffect(() => {
    const id = setInterval(() => fetchData(true), 60000);
    return () => clearInterval(id);
  }, [fetchData]);

  const heroMatch = matches.find(m => m.isLive) || matches[0];
  const carouselMatches = matches.filter(m => m !== heroMatch);

  const chartData = rankings.slice(0, 8).map(r => ({
    name: r.name?.length > 10 ? r.name.substring(0, 10) + '…' : r.name,
    points: parseInt(r.points) || 0,
  }));

  return (
    <motion.div
      className="home-page app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero Section */}
      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">
            {matches.some(m => m.isLive) ? '🔴 Live Now' : 'Featured Match'}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {lastUpdated && <span className="last-updated-text">Updated {lastUpdated}</span>}
            <button
              className={`refresh-btn ${refreshing ? 'spinning' : ''}`}
              onClick={() => fetchData(true)}
              disabled={refreshing}
              aria-label="Refresh"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="skeleton glass-panel hero-skeleton" />
        ) : (
          <HeroMatch match={heroMatch} />
        )}
      </section>

      {/* All Matches Carousel */}
      {!loading && carouselMatches.length > 0 && (
        <section className="home-section">
          <div className="section-header">
            <h2 className="section-title">All Matches</h2>
            <Link to="/" className="view-all-link">View all →</Link>
          </div>
          <div className="matches-carousel">
            {carouselMatches.map(m => (
              <MiniScorecard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      {/* Main Grid */}
      <div className="home-grid">
        {/* Left: News */}
        <section className="home-section news-column">
          <div className="section-header">
            <h2 className="section-title">Latest News</h2>
            <Link to="/news" className="view-all-link">All news →</Link>
          </div>
          <div className="news-list">
            {loading ? (
              [...Array(4)].map((_, i) => <SkeletonNewsCard key={i} />)
            ) : news.length > 0 ? (
              <AnimatePresence>
                {news.map((item, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <NewsCard item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              <div className="empty-state glass-panel">
                <p>No news available.</p>
              </div>
            )}
          </div>
        </section>

        {/* Right: Sidebar */}
        <aside className="home-sidebar">
          {/* Rankings Panel */}
          <div className="sidebar-panel glass-panel">
            <div className="panel-header">
              <h3 className="panel-title">ICC Rankings</h3>
              <div className="filter-tabs" style={{ marginTop: 0 }}>
                {['test', 'odi', 't20'].map(f => (
                  <button
                    key={f}
                    className={`filter-tab ${rankFormat === f ? 'active' : ''}`}
                    onClick={() => setRankFormat(f)}
                  >
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Mini Chart */}
            {!loading && chartData.length > 0 && (
              <div className="rank-chart-wrap">
                <ResponsiveContainer width="100%" height={120}>
                  <BarChart data={chartData} margin={{ top: 4, right: 0, left: -30, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: '#5c7498', fontSize: 9 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,230,118,0.05)' }} />
                    <Bar dataKey="points" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00e676" />
                        <stop offset="100%" stopColor="rgba(0,230,118,0.3)" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="rank-list">
              {loading ? (
                [...Array(5)].map((_, i) => <SkeletonRankingRow key={i} />)
              ) : rankings.slice(0, 6).map((r, i) => (
                <div key={i} className={`rank-row ${i < 3 ? 'rank-podium' : ''}`}>
                  <div className={`rank-medal rank-${i + 1}`}>
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : r.rank}
                  </div>
                  <span className="rank-name">{r.name}</span>
                  <span className="rank-points">{r.points}</span>
                  <div className="rank-bar-wrap">
                    <div
                      className="rank-bar-fill"
                      style={{ width: `${Math.min(100, (parseInt(r.points) / (parseInt(rankings[0]?.points) || 1)) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Link to="/stats" className="panel-view-all">Full Rankings →</Link>
          </div>

          {/* Upcoming Matches */}
          {upcoming.length > 0 && (
            <div className="sidebar-panel glass-panel">
              <h3 className="panel-title" style={{ marginBottom: '16px' }}>Upcoming Matches</h3>
              <div className="upcoming-list">
                {upcoming.map((m, i) => (
                  <div key={i} className="upcoming-item">
                    <div className="upcoming-teams">
                      <span>{m.team1?.shortName || m.team1?.name}</span>
                      <span className="upcoming-vs">vs</span>
                      <span>{m.team2?.shortName || m.team2?.name}</span>
                    </div>
                    <div className="upcoming-meta">
                      <span className={`badge ${formatBadge(m.matchFormat)?.cls || 'badge-upcoming'}`}>
                        {m.matchFormat}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </motion.div>
  );
};

export default Home;