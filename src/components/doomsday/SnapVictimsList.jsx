import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramPanel from '../layout/ParallelogramPanel';

export default function SnapVictimsList({ victims = [] }) {
  return (
    <div className="snap-victims-container">
      <h3 className="subheading-red">2018 DECIMATION (THE BLIP VICTIMS)</h3>
      <div className="snap-victims-grid">
        {victims.map((v) => (
          <ParallelogramPanel key={v.being_slug} className="snap-victim-card" accent="muted">
            <Link to={`/characters/${v.being_slug}`} className="victim-name">
              {v.primary_name}
            </Link>
            <span className="dust-particle-tag">DISINTEGRATED</span>
          </ParallelogramPanel>
        ))}
      </div>
    </div>
  );
}
