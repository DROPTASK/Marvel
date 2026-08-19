import React from 'react';
import { Link } from 'react-router-dom';
import Tag from '../shared/Tag';

export default function PortrayalTimeline({ portrayals = [] }) {
  return (
    <div className="portrayal-timeline-box">
      <h4 className="section-subtitle">PORTRAYAL & RECAST HISTORY</h4>
      <div className="portrayals-list">
        {portrayals.map((p, idx) => (
          <div key={idx} className="portrayal-entry">
            <div className="portrayal-marker" />
            <div className="portrayal-data">
              <div className="portrayal-top">
                <Link to={`/media/${p.media_slug}`} className="portrayal-media-title">
                  {p.media_title}
                </Link>
                <Tag label={p.portrayal_type} variant="dark" size="sm" />
                {p.is_recast && <Tag label="RECAST" variant="red" size="sm" />}
              </div>
              <p className="portrayal-character">
                Portraying: <strong>{p.character_name}</strong> {p.identity_name && `(${p.identity_name})`}
              </p>
              {p.notes && <p className="portrayal-notes">{p.notes}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
