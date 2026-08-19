import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useSearch } from '../hooks/useSearch';
import Loader from '../components/shared/Loader';
import ParallelogramPanel from '../components/layout/ParallelogramPanel';
import Tag from '../components/shared/Tag';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const rawQuery = searchParams.get('q') || '';
  const { results, loading, error, executeSearch } = useSearch();

  useEffect(() => {
    executeSearch(rawQuery);
  }, [rawQuery, executeSearch]);

  const routeMap = {
    character: 'characters',
    identity: 'characters',
    media: 'media',
    actor: 'actors',
    organization: 'teams',
  };

  return (
    <div className="page-container search-results-page">
      <h1 className="page-title">GLOBAL SEARCH RESULTS</h1>
      <p className="page-desc">Querying mainframe for: <span className="highlight-text">"{rawQuery}"</span></p>
      
      <div className="diagonal-divider" />

      {loading ? (
        <Loader message="PARSING DATA STREAMS..." />
      ) : error ? (
        <div className="hud-error-banner">{error}</div>
      ) : results.length === 0 ? (
        <div className="hud-empty-notice">NO MATCHING RECORDS FOUND IN CURRENT TIMELINE.</div>
      ) : (
        <div className="search-results-list">
          {results.map((item, idx) => (
            <Link 
              key={idx} 
              to={`/${routeMap[item.entity_kind]}/${item.slug}`} 
              className="search-result-card-link"
            >
              <ParallelogramPanel interactive className="search-result-card">
                <Tag label={item.entity_kind.toUpperCase()} variant="dark" />
                <div className="search-card-info">
                  <h3 className="search-card-name">{item.name}</h3>
                  <span className="search-card-slug">/{item.slug}</span>
                </div>
              </ParallelogramPanel>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
