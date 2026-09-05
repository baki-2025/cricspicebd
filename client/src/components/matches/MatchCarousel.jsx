import React, { useRef } from 'react';
import MiniScorecard from './MiniScorecard';
import { motion } from 'framer-motion';
import './MatchCarousel.css';

const MatchCarousel = ({ matches }) => {
  const carouselRef = useRef(null);

  if (!matches || matches.length === 0) {
    return <div className="glass-panel" style={{padding: '1rem'}}>No live matches right now.</div>;
  }

  return (
    <div className="carousel-container" ref={carouselRef}>
      <motion.div 
        className="carousel-track"
        drag="x"
        dragConstraints={carouselRef}
        whileTap={{ cursor: "grabbing" }}
      >
        {matches.map(match => (
          <MiniScorecard key={match.id || match.matchId} match={match} />
        ))}
      </motion.div>
    </div>
  );
};

export default MatchCarousel;
