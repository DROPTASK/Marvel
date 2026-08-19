import React from 'react';
import MediaCard from './MediaCard';
import DiagonalDivider from '../layout/DiagonalDivider';

export default function PhaseGroup({ phaseName, mediaList = [] }) {
  return (
    <section className="phase-group-section">
      <div className="phase-header">
        <h2 className="phase-title">{phaseName}</h2>
        <span className="phase-count">{mediaList.length} TITLES</span>
      </div>
      <DiagonalDivider />
      <div className="phase-media-grid">
        {mediaList.map((item) => (
          <MediaCard key={item.slug} media={item} />
        ))}
      </div>
    </section>
  );
}
