import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import LiveTicker from './LiveTicker';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Live', path: '/', icon: '🔴' },
    { name: 'Series', path: '/series' },
    { name: 'Teams', path: '/teams' },
    { name: 'News', path: '/news' },
    { name: 'Videos', path: '/videos' },
    { name: 'Rankings', path: '/stats' },
  ];

  return (
    <>
      <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner app-container">
          <Link to="/" className="nav-brand">
            <div className="brand-icon">
              <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                <circle cx="16" cy="16" r="14" fill="url(#ballGrad)" />
                <path d="M8 10 Q16 4 24 10 Q28 16 24 22 Q16 28 8 22 Q4 16 8 10Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
                <path d="M16 2 Q20 8 20 16 Q20 24 16 30" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
                <defs>
                  <linearGradient id="ballGrad" x1="0" y1="0" x2="32" y2="32">
                    <stop offset="0%" stopColor="#00e676"/>
                    <stop offset="100%" stopColor="#00897b"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="brand-text">
              <span className="brand-cric">Cric</span>
              <span className="brand-spice">Spice</span>
              <span className="brand-bd">BD</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path)) ? 'active' : ''}`}
              >
                {link.icon && <span className="nav-icon">{link.icon}</span>}
                {link.name}
                {(location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path))) && (
                  <motion.div layoutId="nav-indicator" className="nav-active-indicator" />
                )}
              </Link>
            ))}
          </nav>

          <div className="navbar-right">
            <Link to="/news" className="btn-cta">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12z"/>
                <path d="M6 10h12v2H6zm0 4h8v2H6z"/>
              </svg>
              News
            </Link>
            <button
              className={`hamburger-btn ${isMobileMenuOpen ? 'open' : ''}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              <nav className="mobile-nav-links">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.icon && <span>{link.icon}</span>}
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <LiveTicker />
    </>
  );
};

export default Navbar;
