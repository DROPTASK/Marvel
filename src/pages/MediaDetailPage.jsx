import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMediaBySlug, getMediaCast } from '../api/media';
import Loader from '../components/shared/Loader';
import ParallelogramPanel from '../components/layout/ParallelogramPanel';
import DiagonalDivider from '../components/layout/DiagonalDivider';
import Tag from '../components/shared/Tag';

export default function MediaDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState({ media: null, cast: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getMediaBySlug(slug), getMediaCast(slug)])
      .then(([mediaRes, castRes]) => {
        if (!mediaRes) throw new Error("Media record not found.");
        setData({ media: mediaRes, cast: castRes || [] });
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loader message="LOADING SECURE VIDEO ARCHIVE..." />;
  if (error) return <div className="hud-error-banner">{error}</div>;

  const { media, cast } = data;

  return (
    <div className="page-container media-detail-page">
      <div className="media-hero">
        <div className="media-poster-large">
          {media.poster_url ? (
            <img src={media.poster_url} alt={media.title} />
          ) : (
            <div className="poster-fallback-large">NO IMAGE RECORD</div>
          )}
        </div>
        <div className="media-hero-info">
          <Tag label={media.media_type.toUpperCase()} variant="gold" />
          <h1 className="media-title-large">{media.title}</h1>
          <p className="media-synopsis">{media.synopsis}</p>
          
          <div className="media-meta-grid">
            <ParallelogramPanel accent="muted" className="meta-box">
              <span>DIRECTOR</span>
              <strong>{media.director || 'UNKNOWN'}</strong>
            </ParallelogramPanel>
            <ParallelogramPanel accent="muted" className="meta-box">
              <span>RELEASE DATE</span>
              <strong>{media.release_date || 'TBA'}</strong>
            </ParallelogramPanel>
            <ParallelogramPanel accent="muted" className="meta-box">
              <span>RUNTIME</span>
              <strong>{media.runtime_minutes ? `${media.runtime_minutes} MIN` : 'UNKNOWN'}</strong>
            </ParallelogramPanel>
          </div>
        </div>
      </div>

      <DiagonalDivider label="IDENTIFIED CAST & ENTITIES" />

      <div className="cast-grid">
        {cast.map(c => (
          <ParallelogramPanel key={c.being_id} className="cast-card">
            <Link to={`/characters/${c.being_slug}`} className="cast-character-link">
              <strong>{c.being_name}</strong>
            </Link>
            <span className="cast-role-tag">ROLE: {c.role_type.toUpperCase()}</span>
            {c.identity_name && <p className="cast-alias">As: {c.identity_name}</p>}
          </ParallelogramPanel>
        ))}
      </div>
    </div>
  );
}
