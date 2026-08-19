import React from 'react';

export default function StatusBoard({ counts = { alive: 0, deceased: 0, snapped: 0, restored: 0 } }) {
  return (
    <div className="doomsday-board-grid">
      <div className="stat-card stat-alive">
        <span className="stat-num">{counts.alive}</span>
        <span className="stat-label">ACTIVE / ALIVE</span>
      </div>
      <div className="stat-card stat-snapped">
        <span className="stat-num">{counts.snapped}</span>
        <span className="stat-label">SNAPPED / DUSTED</span>
      </div>
      <div className="stat-card stat-deceased">
        <span className="stat-num">{counts.deceased}</span>
        <span className="stat-label">CONFIRMED DECEASED</span>
      </div>
      <div className="stat-card stat-restored">
        <span className="stat-num">{counts.restored}</span>
        <span className="stat-label">RESURRECTED</span>
      </div>
    </div>
  );
}
