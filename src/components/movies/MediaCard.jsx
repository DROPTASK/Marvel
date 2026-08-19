import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramPanel from '../layout/ParallelogramPanel';
import Tag from '../shared/Tag';

export default function MediaCard({ media }) {
  const {
    slug,
    title,
    media_type,
    release_date,
    runtime_minutes,
    director,
    poster_url,
  } = media;

  const year = release_date ? new Date(release_date).getFullYear() : 'TBA';

  return (
    <Link to={`/media/${slug}`} className="media-card-link">
      <ParallelogramPanel interactive className="media-card">
        <div className="media-poster-box">
          {poster_url ? (
            <img src={poster_url} alt={title} className="poster-img" loading="lazy" />
          ) : (
            <div className="poster-fallback">
              <span>{title}</span>
            </div>
          )}
          <span className="media-type-badge">{media_type.toUpperCase()}</span>
        </div>

        <div className="media-info">
          <span className="media-year">{year}</span>
          <h3 className="media-title">{title}</h3>
          {director && <p className="media-director">DIR: {director}</p>}
          {runtime_minutes && <span className="media-runtime">{runtime_minutes} MIN</span>}
        </div>
      </ParallelogramPanel>
    </Link>
  );
}
