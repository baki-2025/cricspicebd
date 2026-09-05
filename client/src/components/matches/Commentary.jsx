import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Commentary.css';

const Commentary = ({ matchId }) => {
  const [commentary, setCommentary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommentary = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/matches/${matchId}/commentary`);
        // Map the Cricbuzz API format to our UI format
        const mappedData = (response.data.commentaryList || []).map(item => ({
          over: item.overNumber || '',
          text: item.commText || '',
          event: item.event || '',
          runs: item.overSeparator ? '' : (item.commText?.includes('FOUR') ? '4' : item.commText?.includes('SIX') ? '6' : item.commText?.includes('OUT') ? 'W' : ''),
          isHeader: !!item.overSeparator
        }));
        setCommentary(mappedData);
      } catch (error) {
        console.error("Error fetching commentary:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCommentary();
  }, [matchId]);

  if (loading) return <div className="glass-panel tab-content-panel">Loading commentary...</div>;

  return (
    <div className="glass-panel tab-content-panel commentary-container">
      <div className="commentary-list">
        {commentary.length > 0 ? (
          commentary.map((comm, index) => (
            <div key={index} className={`commentary-item ${comm.isHeader ? 'comm-separator' : ''}`}>
              {!comm.isHeader && (
                <>
                  <div className="comm-meta">
                    <span className="comm-over">{comm.over}</span>
                  </div>
                  <div className="comm-content">
                    <div className="comm-header">
                      {comm.runs && (
                        <span className={`comm-runs ${comm.runs === 'W' ? 'wicket' : comm.runs === '4' || comm.runs === '6' ? 'boundary' : ''}`}>
                          {comm.runs === 'W' ? 'OUT' : `${comm.runs} runs`}
                        </span>
                      )}
                    </div>
                    <p className="comm-text" dangerouslySetInnerHTML={{ __html: comm.text }}></p>
                  </div>
                </>
              )}
              {comm.isHeader && <div className="over-separator">{comm.text}</div>}
            </div>
          ))
        ) : (
          <p style={{textAlign: 'center', padding: '2rem'}}>No commentary available for this match yet.</p>
        )}
      </div>
    </div>
  );
};

export default Commentary;
