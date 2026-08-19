import React from 'react';
import { useEntity } from '../hooks/useEntity';
import { getActors } from '../api/actors';
import ActorCard from '../components/actors/ActorCard';
import Loader from '../components/shared/Loader';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function ActorsPage() {
  const { data: actors, loading, error } = useEntity(getActors);

  return (
    <div className="page-container actors-page">
      <h1 className="page-title">TALENT REGISTRY</h1>
      <p className="page-desc">Real-world operatives portraying entities across the multiverse.</p>
      <DiagonalDivider />
      
      {loading ? <Loader message="SCANNING TALENT DATABASE..." /> : error ? <div className="hud-error-banner">{error}</div> : (
        <div className="actors-grid">
          {actors?.map(actor => (
            <ActorCard key={actor.slug} actor={actor} />
          ))}
        </div>
      )}
    </div>
  );
}
