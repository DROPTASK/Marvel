import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TabNav from './TabNav';
import SearchBar from '../shared/SearchBar';

export default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="site-header">
      <div className="navbar-container">
        {/* Brand Shield / Logo */}
        <Link to="/" className="brand-logo" aria-label="Marvel India Home">
          <div className="logo-badge">
            <span className="logo-main">MARVEL</span>
            <span className="logo-sub">INDIA</span>
          </div>
          <span className="logo-hud-tag">MCU DB // v2.0</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="desktop-nav-wrap">
          <TabNav onNavigate={() => setMobileMenuOpen(false)} />
        </div>

        {/* Global Omnibar Search */}
        <div className="header-search-wrap">
          <SearchBar placeholder="Search hero, film, actor..." />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle Navigation"
        >
          <div className={`hamburger-icon ${mobileMenuOpen ? 'open' : ''}`}>
            <span />
            <span />
            <span />
          </div>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-search-slot">
            <SearchBar onSelect={() => setMobileMenuOpen(false)} />
          </div>
          <TabNav onNavigate={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </header>
  );
}
