import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SkeletonNewsCard } from '../components/common/Skeleton';
import './News.css';

const API = 'http://localhost:5000/api/matches';

const NewsCard = ({ item, large }) => {
  const story = item?.story || item;
  const title = story?.hline || story?.headline || 'Cricket News';
  const intro = story?.intro || story?.body || '';
  const time = story?.pubTime
    ? new Date(parseInt(story.pubTime)).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })
    : '';
  const url = story?.sourceId
    ? `https://www.cricbuzz.com/cricket-news/${story.sourceId}/${story.seoHeadline || 'article'}`
    : '#';

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={`news-article-card glass-card ${large ? 'news-article-card--large' : ''}`}
    >
      <div className="nac-body">
        <div className="nac-meta">
          <span className="nac-chip">Cricket</span>
          {time && <span className="nac-time">{time}</span>}
        </div>
        <h3 className={large ? 'nac-title-large' : 'nac-title'}>{title}</h3>
        <p className="nac-intro">{intro}</p>
      </div>
      <div className="nac-footer">
        <span className="nac-read-more">Read more →</span>
      </div>
    </a>
  );
};

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(8);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API}/news`);
        setNews(res.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const filterTabs = [
    { id: 'all', label: 'All News' },
    { id: 'match', label: 'Match Reports' },
    { id: 'interview', label: 'Interviews' },
    { id: 'analysis', label: 'Analysis' },
  ];

  const filteredNews = news.filter(item => {
    if (filter === 'all') return true;
    const title = (item?.story?.hline || item?.hline || '').toLowerCase();
    const intro = (item?.story?.intro || item?.intro || '').toLowerCase();
    const text = title + intro;
    if (filter === 'match') return text.includes('match') || text.includes('vs') || text.includes('series') || text.includes('win') || text.includes('score');
    if (filter === 'interview') return text.includes('interview') || text.includes('says') || text.includes('said') || text.includes('exclusive');
    if (filter === 'analysis') return text.includes('analysis') || text.includes('preview') || text.includes('review') || text.includes('expert');
    return true;
  });

  const visibleNews = filteredNews.slice(0, page);

  return (
    <motion.div
      className="news-page app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="page-header glass-panel">
        <div>
          <h1 className="page-title">Cricket News</h1>
          <p style={{ color:'var(--text-muted)', fontSize:'0.85rem', marginTop:'4px' }}>
            Latest updates from around the cricket world
          </p>
        </div>
        <div className="filter-tabs">
          {filterTabs.map(t => (
            <button
              key={t.id}
              className={`filter-tab ${filter === t.id ? 'active' : ''}`}
              onClick={() => { setFilter(t.id); setPage(8); }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="news-grid">
          {[...Array(8)].map((_, i) => <SkeletonNewsCard key={i} />)}
        </div>
      ) : filteredNews.length > 0 ? (
        <>
          {/* Featured top story */}
          {page >= 8 && visibleNews[0] && (
            <div className="news-featured">
              <NewsCard item={visibleNews[0]} large />
            </div>
          )}
          <div className="news-grid">
            {visibleNews.slice(page >= 8 ? 1 : 0).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <NewsCard item={item} />
              </motion.div>
            ))}
          </div>
          {filteredNews.length > visibleNews.length && (
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <button
                className="btn btn-ghost"
                onClick={() => setPage(p => p + 8)}
              >
                Load More Articles
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state glass-panel" style={{ marginTop: '24px' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 22h16a2 2 0 002-2V4a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 01-2 2zm0 0a2 2 0 01-2-2v-9c0-1.1.9-2 2-2h2"/>
            <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>
          </svg>
          <h3>No articles found</h3>
          <p>Try selecting a different category filter.</p>
        </div>
      )}
    </motion.div>
  );
};

export default News;
