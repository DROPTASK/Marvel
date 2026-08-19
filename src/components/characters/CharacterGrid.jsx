import React from 'react';
import CharacterCard from './CharacterCard';
import Loader from '../shared/Loader';

export default function CharacterGrid({ characters, loading, error }) {
  if (loading) return <Loader message="ACCESSING BEINGS REGISTRY..." />;
  if (error) return <div className="hud-error-banner">ALERT: Failed to retrieve beings. {error}</div>;
  if (!characters || characters.length === 0) {
    return <div className="hud-empty-notice">NO BEINGS MATCHING CURRENT PARAMETERS.</div>;
  }

  return (
    <div className="character-grid">
      {characters.map((char) => (
        <CharacterCard key={char.slug || char.id} character={char} />
      ))}
    </div>
  );
}
