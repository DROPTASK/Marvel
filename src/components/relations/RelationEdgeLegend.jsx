import React from 'react';

export default function RelationEdgeLegend() {
  const edges = [
    { type: 'FAMILY', color: '#d4af37', class: 'edge-family' },
    { type: 'ROMANCE', color: '#b3121b', class: 'edge-romance' },
    { type: 'RIVALRY / ENEMY', color: '#630a0f', class: 'edge-rivalry' },
    { type: 'TEAM / ALLY', color: '#f2f2f2', class: 'edge-team' },
  ];

  return (
    <div className="relation-legend-box">
      <h5 className="legend-title">LINK SIGNATURES</h5>
      <div className="legend-items">
        {edges.map((e) => (
          <div key={e.type} className="legend-row">
            <span className="legend-line" style={{ backgroundColor: e.color }} />
            <span className="legend-label">{e.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
