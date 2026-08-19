import React from 'react';
import { useEntity } from '../hooks/useEntity';
import { getTeams } from '../api/teams';
import TeamCard from '../components/teams/TeamCard';
import Loader from '../components/shared/Loader';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function TeamsPage() {
  const { data: teams, loading, error } = useEntity(getTeams);

  return (
    <div className="page-container teams-page">
      <h1 className="page-title">ORGANIZATIONS & FACTIONS</h1>
      <p className="page-desc">Track active and disbanded agencies, syndicates, and heroic alliances.</p>
      <DiagonalDivider />
      
      {loading ? <Loader message="ACCESSING SHIELD MAINFRAME..." /> : error ? <div className="hud-error-banner">{error}</div> : (
        <div className="teams-grid">
          {teams?.map(team => (
            <TeamCard key={team.slug} team={team} />
          ))}
        </div>
      )}
    </div>
  );
}
