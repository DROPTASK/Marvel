import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  getCharacterBySlug, 
  getCharacterIdentities, 
  getCharacterCurrentStatus,
  getCharacterAppearances
} from '../api/characters';
import Loader from '../components/shared/Loader';
import AliasList from '../components/characters/AliasList';
import StatusBadge from '../components/characters/StatusBadge';
import ParallelogramPanel from '../components/layout/ParallelogramPanel';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function CharacterDetailPage() {
  const { slug } = useParams();
  const [dossier, setDossier] = useState({
    being: null,
    identities: [],
    status: null,
    appearances: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    
    // Fetch all related tables concurrently for this slug
    Promise.all([
      getCharacterBySlug(slug),
      getCharacterIdentities(slug),
      getCharacterCurrentStatus(slug),
      getCharacterAppearances(slug)
    ])
    .then(([beingData, idData, statusData, appData]) => {
      if (isMounted) {
        if (!beingData) throw new Error("Character not found.");
        setDossier({
          being: beingData,
          identities: idData || [],
          status: statusData || null,
          appearances: appData || []
        });
        setError(null);
      }
    })
    .catch(err => {
      if (isMounted) setError(err.message);
    })
    .finally(() => {
      if (isMounted) setLoading(false);
    });

    return () => { isMounted = false; };
  }, [slug]);

  if (loading) return <Loader message="DECRYPTING DOSSIER..." />;
  if (error) return <div className="hud-error-banner">{error}</div>;

  const { being, identities, status, appearances } = dossier;

  return (
    <div className="page-container character-detail-page">
      <header className="detail-header">
        <div className="header-meta">
          <span className="universe-tag">{being.universe_code || 'EARTH-616'}</span>
          <StatusBadge status={status?.status || 'unknown'} isPermanent={status?.is_permanent} />
        </div>
        <h1 className="character-primary-name">{being.primary_name}</h1>
        <p className="character-summary">{being.summary}</p>
      </header>

      <DiagonalDivider label="CLASSIFIED DATA" />

      <div className="detail-grid">
        <div className="main-column">
          <AliasList identities={identities} />
          
          <div className="appearances-section">
            <h4 className="section-subtitle">KNOWN APPEARANCES</h4>
            <ul className="hud-list">
              {appearances.map(app => (
                <li key={app.media_id}>
                  <strong>{app.media_title}</strong> — Role: {app.role_type.toUpperCase()}
                </li>
              ))}
              {appearances.length === 0 && <li className="text-muted">No visual records found.</li>}
            </ul>
          </div>
        </div>
        
        <div className="side-column">
          <ParallelogramPanel accent="muted" className="stats-panel">
            <ul className="stats-list">
              <li><span>SPECIES:</span> {being.species_name || 'Classified'}</li>
              <li><span>ALIGNMENT:</span> {being.alignment?.toUpperCase() || 'Neutral'}</li>
              <li><span>TYPE:</span> {being.being_type?.toUpperCase() || 'Organic'}</li>
              <li><span>DOB:</span> {being.birth_date_display || 'Unknown'}</li>
            </ul>
          </ParallelogramPanel>
        </div>
      </div>
    </div>
  );
}
