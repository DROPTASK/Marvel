import React from 'react';
import { Link } from 'react-router-dom';
import Tag from '../shared/Tag';

export default function RosterTimeline({ memberships = [] }) {
  return (
    <div className="roster-timeline-wrapper">
      <h4 className="section-subtitle">HISTORICAL & CURRENT ROSTER</h4>
      <div className="roster-table">
        <div className="roster-header-row">
          <span>OPERATIVE</span>
          <span>ROLE</span>
          <span>ERA / WINDOW</span>
          <span>STATUS</span>
        </div>
        {memberships.map((m, idx) => (
          <div key={idx} className="roster-data-row">
            <div className="operative-name-cell">
              <Link to={`/characters/${m.being_slug}`}>{m.being_name}</Link>
              {m.is_founder && <Tag label="FOUNDER" variant="gold" size="sm" />}
            </div>
            <span className="role-cell">{m.role || 'Member'}</span>
            <span className="tenure-cell">
              {m.joined_display || 'Genesis'} — {m.still_member ? 'PRESENT' : (m.left_display || 'Disbanded')}
            </span>
            <span className="status-cell">
              <Tag
                label={m.still_member ? 'ACTIVE' : 'FORMER'}
                variant={m.still_member ? 'default' : 'dark'}
                size="sm"
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
