import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramPanel from '../layout/ParallelogramPanel';

export default function ActorCard({ actor }) {
  const { slug, full_name, nationality, portrayed_characters = [] } = actor;

  return (
    <Link to={`/actors/${slug}`} className="actor-card-link">
      <ParallelogramPanel interactive className="actor-card">
        <div className="actor-hud-head">
          <span className="actor-nat">{nationality || 'GLOBAL'}</span>
        </div>
        <h3 className="actor-name">{full_name}</h3>

        <div className="actor-roles-summary">
          <span className="roles-label">ROLES PORTRAYED:</span>
          <div className="roles-list">
            {portrayed_characters.map((c, i) => (
              <span key={i} className="character-pill">
                {c.name} {c.is_recast && '(RECAST)'}
              </span>
            ))}
          </div>
        </div>
      </ParallelogramPanel>
    </Link>
  );
}
