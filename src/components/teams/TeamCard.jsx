import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramPanel from '../layout/ParallelogramPanel';
import Tag from '../shared/Tag';

export default function TeamCard({ team }) {
  const {
    slug,
    name,
    org_type = 'hero_team',
    headquarters_name,
    member_count = 0,
  } = team;

  return (
    <Link to={`/teams/${slug}`} className="team-card-link">
      <ParallelogramPanel interactive className="team-card">
        <div className="team-card-header">
          <Tag
            label={org_type.replace('_', ' ').toUpperCase()}
            variant={org_type === 'hero_team' ? 'gold' : org_type === 'villain_org' ? 'red' : 'default'}
            size="sm"
          />
          <span className="member-counter">{member_count} OPERATIVES</span>
        </div>

        <h3 className="team-name">{name}</h3>

        {headquarters_name && (
          <p className="team-hq">
            <span>HQ:</span> {headquarters_name}
          </p>
        )}
      </ParallelogramPanel>
    </Link>
  );
}
