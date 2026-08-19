import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getActorBySlug, getActorPortrayals } from '../api/actors';
import Loader from '../components/shared/Loader';
import PortrayalTimeline from '../components/actors/PortrayalTimeline';
import ParallelogramPanel from '../components/layout/ParallelogramPanel';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function ActorDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState({ actor: null, portrayals: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getActorBySlug(slug), getActorPortrayals(slug)])
      .then(([actorRes, portRes]) => {
        if (!actorRes) throw new Error("Actor record not found.");
        setData({ actor: actorRes, portrayals: portRes || [] });
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loader message="COMPILING ACTOR DOSSIER..." />;
  if (error) return <div className="hud-error-banner">{error}</div>;

  const { actor, portrayals } = data;

  return (
    <div className="page-container actor-detail-page">
      <header className="detail-header">
        <h1 className="actor-primary-name">{actor.full_name}</h1>
        <p className="actor-bio">{actor.bio}</p>
      </header>

      <DiagonalDivider label="REAL-WORLD METADATA" />

      <div className="detail-grid">
        <div className="main-column">
          <PortrayalTimeline portrayals={portrayals} />
        </div>
        
        <div className="side-column">
          <ParallelogramPanel accent="muted" className="stats-panel">
            <ul className="stats-list">
              <li><span>DOB:</span> {actor.birth_date || 'Classified'}</li>
              <li><span>NATIONALITY:</span> {actor.nationality?.toUpperCase() || 'Unknown'}</li>
              <li><span>TOTAL ROLES:</span> {portrayals.length}</li>
            </ul>
          </ParallelogramPanel>
        </div>
      </div>
    </div>
  );
}
