import React from 'react';

export default function SagaBanner({ title, eraSpan, description }) {
  return (
    <div className="saga-hero-banner parallelogram">
      <div className="parallelogram-inner saga-banner-content">
        <div className="saga-tag">CANONICAL SAGA</div>
        <h1 className="saga-title">{title}</h1>
        <p className="saga-span">{eraSpan}</p>
        {description && <p className="saga-desc">{description}</p>}
      </div>
    </div>
  );
}
