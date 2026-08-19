import React from 'react';
import Tag from '../shared/Tag';

export default function AliasList({ identities = [] }) {
  if (!identities.length) return null;

  return (
    <div className="identities-block">
      <h4 className="section-subtitle">KNOWN ALIASES & IDENTITIES</h4>
      <div className="identities-grid">
        {identities.map((identity) => (
          <div key={identity.id || identity.alias_name} className="identity-item">
            <div className="identity-header">
              <span className="identity-name">{identity.alias_name}</span>
              {identity.is_primary && <Tag label="PRIMARY" variant="gold" size="sm" />}
            </div>
            <div className="identity-meta">
              <span className="identity-type">TYPE: {identity.identity_type.toUpperCase()}</span>
              {identity.description && <p className="identity-desc">{identity.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
