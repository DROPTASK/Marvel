import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramPanel from '../layout/ParallelogramPanel';
import Tag from '../shared/Tag';

export default function DeathCard({ casualty }) {
  const {
    being_name,
    being_slug,
    event_title,
    event_slug,
    effective_display,
    is_permanent,
    notes,
  } = casualty;

  return (
    <ParallelogramPanel className="death-card" accent="red">
      <div className="death-card-header">
        <Link to={`/characters/${being_slug}`} className="death-character-name">
          {being_name}
        </Link>
        <Tag
          label={is_permanent ? 'PERMANENT' : 'REVERSIBLE'}
          variant={is_permanent ? 'red' : 'dark'}
          size="sm"
        />
      </div>

      <div className="death-details">
        <p className="death-time">TIMESTAMP: {effective_display || 'UNKNOWN'}</p>
        {event_title && (
          <p className="death-event">
            INCIDENT: <Link to={`/events/${event_slug}`}>{event_title}</Link>
          </p>
        )}
        {notes && <p className="death-notes">{notes}</p>}
      </div>
    </ParallelogramPanel>
  );
}
