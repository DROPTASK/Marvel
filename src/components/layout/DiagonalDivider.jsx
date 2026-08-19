import React from 'react';

export default function DiagonalDivider({ label = null, className = '' }) {
  return (
    <div className={`diagonal-divider-container ${className}`}>
      <div className="diagonal-divider" />
      {label && (
        <div className="diagonal-divider-label">
          <span>{label}</span>
        </div>
      )}
    </div>
  );
}
