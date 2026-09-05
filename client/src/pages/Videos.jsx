import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import './Videos.css';

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/matches/videos');
        setVideos(response.data || []);
      } catch (error) {
        console.error("Error fetching videos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  return (
    <div className="videos-page app-container">
      <div className="page-header glass-panel">
        <h1 className="page-title">Latest Videos</h1>
      </div>

      <div className="videos-content">
        {loading ? (
          <div className="loading-state">
             <p>Loading videos...</p>
          </div>
        ) : videos.length > 0 ? (
          <div className="videos-grid">
            {videos.map((video, index) => (
              <motion.div 
                key={index} 
                className="video-card glass-panel hover-scale"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="video-thumbnail">
                  <img src={video.video?.image?.url || 'https://via.placeholder.com/320x180'} alt={video.video?.headline} />
                  <div className="play-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M8 5v14l11-7z"></path>
                    </svg>
                  </div>
                </div>
                <div className="video-info">
                  <h3 className="video-title">{video.video?.headline}</h3>
                  <p className="video-meta">{video.video?.publishedTime}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="empty-state glass-panel">
            <div className="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M23 7l-7 5 7 5V7z"></path>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
            </div>
            <h3>No Videos Available</h3>
            <p>Video content is currently not available from the data provider. Please check back later for match highlights and interviews.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Videos;
