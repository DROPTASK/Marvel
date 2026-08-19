import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-glow-bar" />
      <div className="footer-grid">
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <h3>MARVEL INDIA</h3>
            <p className="system-status">
              <span className="status-dot pulsing" /> SYSTEM OPERATIONAL // SACRED TIMELINE MONITORED
            </p>
          </div>
          <p className="footer-desc">
            In-universe database tracking all beings, multiversal variants, timeline occurrences, and casualties across Earth-616 and beyond.
          </p>
        </div>

        <div className="footer-col">
          <h4>DATABASE SECTORS</h4>
          <ul className="footer-links">
            <li><Link to="/characters">Registry of Beings</Link></li>
            <li><Link to="/media">Media Archives</Link></li>
            <li><Link to="/timeline">Earth's Chronology</Link></li>
            <li><Link to="/doomsday">Doomsday Tracker</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>MULTIVERSE INTEL</h4>
          <ul className="footer-links">
            <li><Link to="/multiverse">Realities & Variants</Link></li>
            <li><Link to="/relations">Entity Connection Graph</Link></li>
            <li><Link to="/teams">Active Organizations</Link></li>
            <li><Link to="/actors">Cast & Recasts</Link></li>
          </ul>
        </div>

        <div className="footer-col tech-col">
          <h4>TELEMETRY</h4>
          <div className="hud-metric-box">
            <div className="metric-row"><span>PRIMARY CONTINUITY:</span> <strong>EARTH-199999</strong></div>
            <div className="metric-row"><span>ACTIVE THREAT LEVEL:</span> <strong className="threat-high">MULTIVERSAL</strong></div>
            <div className="metric-row"><span>SECURITY PROTOCOL:</span> <strong>SWORD-VERIFIED</strong></div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} MARVEL INDIA ARCHIVES. Non-commercial cataloging system.</p>
        <div className="footer-hud-lines">
          <span className="hud-hash">#616-SEC-CLEARANCE</span>
        </div>
      </div>
    </footer>
  );
}
