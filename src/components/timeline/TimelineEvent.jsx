import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramPanel from '../layout/ParallelogramPanel';
import Tag from '../shared/Tag';

export default function TimelineEvent({ event }) {
  const {
    slug,
    title,
    event_type,
    event_date_display,
    significance_level = 1,
    description,
    location_name,
  } = event;

  const significanceStars = '★'.repeat(significance_level);

  return (
    <div className="timeline-event-item">
      <div className="timeline-event-connector">
        <div className="connector-dot" />
        <div className="connector-line" />
      </div>

      <ParallelogramPanel className="event-card-panel" interactive>
        <div className="event-top-bar">
          <span className="event-date">{event_date_display || 'UNKNOWN DATE'}</span>
          <span className="event-significance" title={`Significance: Level ${significance_level}`}>
            {significanceStars}
          </span>
        </div>

        <h4 className="event-title">{title}</h4>

        <div className="event-meta-row">
          <Tag label={event_type} variant="red" size="sm" />
          {location_name && <Tag label={location_name} variant="dark" size="sm" />}
        </div>

        {description && <p className="event-description">{description}</p>}
      </ParallelogramPanel>
    </div>
  );
}
