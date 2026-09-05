import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  const links = {
    Cricket: [
      { label: 'Live Scores', path: '/' },
      { label: 'Series', path: '/series' },
      { label: 'Teams', path: '/teams' },
      { label: 'Rankings', path: '/stats' },
    ],
    Content: [
      { label: 'News', path: '/news' },
      { label: 'Videos', path: '/videos' },
    ],
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner app-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
                <circle cx="16" cy="16" r="14" fill="url(#footerBallGrad)" />
                <path d="M8 10 Q16 4 24 10 Q28 16 24 22 Q16 28 8 22 Q4 16 8 10Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
                <defs>
                  <linearGradient id="footerBallGrad" x1="0" y1="0" x2="32" y2="32">
                    <stop offset="0%" stopColor="#00e676"/>
                    <stop offset="100%" stopColor="#00897b"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="footer-brand-name">
                <span style={{color:'#00e676'}}>Cric</span>Spice<span style={{color:'#f59e0b', fontSize:'0.7em', verticalAlign:'super'}}>BD</span>
              </span>
            </div>
            <p className="footer-tagline">
              Bangladesh's premier cricket portal — live scores, news, rankings, and more.
            </p>
            <div className="footer-socials">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Twitter/X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            {Object.entries(links).map(([group, items]) => (
              <div key={group} className="footer-link-group">
                <h4 className="footer-group-title">{group}</h4>
                <ul>
                  {items.map(item => (
                    <li key={item.label}>
                      <Link to={item.path} className="footer-link">{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} CricSpiceBD. All rights reserved.
          </p>
          <p className="footer-disclaimer">
            Cricket data powered by <span style={{color:'#00e676'}}>Cricbuzz API</span> via RapidAPI. For entertainment purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
