import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getTeamBySlug, getTeamRoster } from '../api/teams';
import Loader from '../components/shared/Loader';
import RosterTimeline from '../components/teams/RosterTimeline';
import ParallelogramPanel from '../components/layout/ParallelogramPanel';
import DiagonalDivider from '../components/layout/DiagonalDivider';
import Tag from '../components/shared/Tag';

export default function TeamDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState({ team: null, roster: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getTeamBySlug(slug), getTeamRoster(slug)])
      .then(([teamRes, rosterRes]) => {
        if (!teamRes) throw new Error("Organization not found.");
        setData({ team: teamRes, roster: rosterRes || [] });
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loader message="DECRYPTING ROSTER..." />;
  if (error) return <div className="hud-error-banner">{error}</div>;

  const { team, roster } = data;

  return (
    <div className="page-container team-detail-page">
      <header className="detail-header">
        <div className="header-meta">
          <Tag label={team.org_type.replace('_', ' ').toUpperCase()} variant="gold" />
        </div>
        <h1 className="team-primary-name">{team.name}</h1>
        <p className="team-desc">{team.description}</p>
      </header>

      <DiagonalDivider label="FACTION INTEL" />

      <div className="detail-grid">
        <div className="main-column">
          <RosterTimeline memberships={roster} />
        </div>
        
        <div className="side-column">
          <ParallelogramPanel accent="muted" className="stats-panel">
            <ul className="stats-list">
              <li><span>HQ:</span> {team.headquarters_name || 'Classified'}</li>
              <li><span>FOUNDED:</span> {team.founded_display || 'Unknown'}</li>
              <li><span>DISBANDED:</span> {team.disbanded_display || 'Active'}</li>
              <li><span>TOTAL MEMBERS:</span> {roster.length}</li>
            </ul>
          </ParallelogramPanel>
        </div>
      </div>
    </div>
  );
}
