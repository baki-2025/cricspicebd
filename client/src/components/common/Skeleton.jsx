import React from 'react';
import './Skeleton.css';

export const SkeletonMatchCard = () => (
  <div className="skeleton-match-card glass-panel">
    <div className="skeleton skeleton-header" />
    <div className="skel-row">
      <div className="skeleton skeleton-text-sm" style={{width:'40px'}} />
      <div className="skeleton skeleton-text-sm" style={{width:'60px'}} />
    </div>
    <div className="skel-row">
      <div className="skeleton skeleton-text-sm" style={{width:'40px'}} />
      <div className="skeleton skeleton-text-sm" style={{width:'60px'}} />
    </div>
    <div className="skeleton skeleton-status" />
  </div>
);

export const SkeletonScorecard = () => (
  <div className="skeleton-scorecard glass-panel">
    <div className="skeleton skeleton-title" />
    {[...Array(6)].map((_, i) => (
      <div key={i} className="skel-row" style={{marginBottom:'12px'}}>
        <div className="skeleton skeleton-text" style={{width:'120px'}} />
        <div className="skeleton skeleton-text-sm" style={{width:'40px'}} />
        <div className="skeleton skeleton-text-sm" style={{width:'40px'}} />
        <div className="skeleton skeleton-text-sm" style={{width:'40px'}} />
      </div>
    ))}
  </div>
);

export const SkeletonNewsCard = () => (
  <div className="skeleton-news-card glass-panel">
    <div className="skeleton skeleton-news-img" />
    <div className="skeleton-news-body">
      <div className="skeleton skeleton-text-sm" style={{width:'80px', marginBottom:'8px'}} />
      <div className="skeleton skeleton-text" style={{marginBottom:'6px'}} />
      <div className="skeleton skeleton-text" style={{width:'80%'}} />
    </div>
  </div>
);

export const SkeletonRankingRow = () => (
  <div className="skel-row" style={{padding:'14px 16px', borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
    <div className="skeleton skeleton-text-sm" style={{width:'24px'}} />
    <div className="skeleton skeleton-text" style={{flex:1, margin:'0 12px'}} />
    <div className="skeleton skeleton-text-sm" style={{width:'50px'}} />
    <div className="skeleton skeleton-text-sm" style={{width:'50px'}} />
  </div>
);

export const SkeletonTeamCard = () => (
  <div className="skeleton-team-card glass-panel">
    <div className="skeleton skeleton-avatar" />
    <div className="skeleton skeleton-text-sm" style={{width:'80px', margin:'0 auto'}} />
    <div className="skeleton skeleton-text-sm" style={{width:'40px', margin:'6px auto 0'}} />
  </div>
);
