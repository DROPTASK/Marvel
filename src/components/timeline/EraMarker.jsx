import React from 'react';

export default function EraMarker({ eraName, startDisplay, endDisplay, description }) {
  return (
    <div className="era-marker-node">
      <div className="era-indicator-hex" />
      <div className="era-details">
        <h3 className="era-name">{eraName}</h3>
        <span className="era-time-window">[{startDisplay || 'ORIGIN'} — {endDisplay || 'PRESENT'}]</span>
        {description && <p className="era-desc">{description}</p>}
      </div>
    </div>
  );
}
