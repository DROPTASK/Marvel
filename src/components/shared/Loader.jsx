import React from 'react';

export default function Loader({ message = 'SEARCHING ARCHIVES...' }) {
  return (
    <div className="hud-loader-wrap" role="status">
      <div className="radar-circle">
        <div className="radar-sweep" />
        <div className="radar-crosshair-h" />
        <div className="radar-crosshair-v" />
      </div>
      <p className="loader-text">{message}</p>
      <span className="sr-only">Loading content...</span>
    </div>
  );
}
