import React from 'react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'HOME', path: '/' },
  { label: 'CHARACTERS', path: '/characters' },
  { label: 'MOVIES & SHOWS', path: '/media' },
  { label: "EARTH'S TIMELINE", path: '/timeline' },
  { label: 'DOOMSDAY', path: '/doomsday' },
  { label: 'RELATION MAP', path: '/relations' },
  { label: 'ACTORS', path: '/actors' },
  { label: 'TEAMS', path: '/teams' },
  { label: 'MULTIVERSE', path: '/multiverse' },
];

export default function TabNav({ onNavigate }) {
  return (
    <nav className="tab-nav" aria-label="Main Navigation">
      <div className="tab-nav-list">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onNavigate}
            className={({ isActive }) =>
              `tab-item ${isActive ? 'tab-item-active' : ''}`
            }
          >
            <span className="tab-text">{item.label}</span>
            <span className="tab-indicator" />
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
