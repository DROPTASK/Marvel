import React from 'react';
import { useEntity } from '../hooks/useEntity';
import { getDoomsdayBoard } from '../api/events';
import StatusBoard from '../components/doomsday/StatusBoard';
import SnapVictimsList from '../components/doomsday/SnapVictimsList';
import Loader from '../components/shared/Loader';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function DoomsdayPage() {
  const { data: doomsdayData, loading, error } = useEntity(getDoomsdayBoard);

  if (loading) return <Loader message="ACCESSING CASUALTY REPORTS..." />;
  if (error) return <div className="hud-error-banner">{error}</div>;

  // Assuming API returns { counts: {}, snapVictims: [], recentDeaths: [] }
  const { counts, snapVictims } = doomsdayData || { counts: {}, snapVictims: [] };

  return (
    <div className="page-container doomsday-page">
      <h1 className="page-title">DOOMSDAY PROTOCOL</h1>
      <p className="page-desc">Live tracker of vital statuses, historical casualties, and resurrection anomalies.</p>
      
      <StatusBoard counts={counts} />
      <DiagonalDivider />
      
      {snapVictims && snapVictims.length > 0 && (
        <SnapVictimsList victims={snapVictims} />
      )}
    </div>
  );
}
