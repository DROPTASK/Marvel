import React from 'react';

const STATUS_CONFIG = {
  alive: { label: 'ALIVE', color: 'status-alive', icon: '●' },
  deceased: { label: 'DECEASED', color: 'status-deceased', icon: '✕' },
  snapped_dusted: { label: 'SNAPPED', color: 'status-snapped', icon: '◌' },
  resurrected: { label: 'RESTORED', color: 'status-resurrected', icon: '▲' },
  missing: { label: 'MISSING', color: 'status-missing', icon: '?' },
  brainwashed: { label: 'COMPROMISED', color: 'status-compromised', icon: '◆' },
  unknown: { label: 'UNKNOWN', color: 'status-unknown', icon: '—' },
};

export default function StatusBadge({ status = 'unknown', isPermanent = false }) {
  const current = STATUS_CONFIG[status.toLowerCase()] || STATUS_CONFIG.unknown;

  return (
    <span className={`status-pill ${current.color}`}>
      <span className="status-icon">{current.icon}</span>
      <span className="status-label">{current.label}</span>
      {isPermanent && <span className="status-perm-tag">PERM</span>}
    </span>
  );
}
