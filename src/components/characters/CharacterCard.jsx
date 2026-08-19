import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramPanel from '../layout/ParallelogramPanel';
import StatusBadge from './StatusBadge';
import Tag from '../shared/Tag';

export default function CharacterCard({ character }) {
  const {
    slug,
    primary_name,
    alignment = 'neutral',
    being_type = 'organic',
    primary_identity,
    current_status,
    universe_code = 'Earth-616',
    image_url,
  } = character;

  return (
    <Link to={`/characters/${slug}`} className="character-card-link">
      <ParallelogramPanel interactive className="character-card">
        <div className="card-top-hud">
          <span className="universe-code">{universe_code}</span>
          <StatusBadge status={current_status?.status || 'alive'} />
        </div>

        <div className="card-media-slot">
          {image_url ? (
            <img src={image_url} alt={primary_name} className="character-img" loading="lazy" />
          ) : (
            <div className="character-fallback-avatar">
              <span>{primary_name.charAt(0)}</span>
            </div>
          )}
          <div className="media-overlay-gradient" />
        </div>

        <div className="card-content">
          <h3 className="character-name">{primary_name}</h3>
          {primary_identity && (
            <p className="primary-alias">AKA {primary_identity.alias_name}</p>
          )}

          <div className="card-tags">
            <Tag label={alignment} variant={alignment === 'hero' ? 'gold' : alignment === 'villain' ? 'red' : 'dark'} size="sm" />
            <Tag label={being_type} variant="default" size="sm" />
          </div>
        </div>
      </ParallelogramPanel>
    </Link>
  );
}
