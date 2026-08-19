import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { resolveSearch } from '../api/search';

export function useSearch(initialQuery = '') {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const executeSearch = useCallback(async (searchQuery, autoRedirect = false) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await resolveSearch(searchQuery);
      
      // Auto-redirect if there is exactly 1 match and autoRedirect is true (e.g., from OmniBar Enter key)
      if (autoRedirect && data.length === 1 && data[0].name.toLowerCase() === searchQuery.toLowerCase()) {
        const item = data[0];
        const routeMap = {
          character: `/characters/${item.slug}`,
          identity: `/characters/${item.slug}`,
          media: `/media/${item.slug}`,
          actor: `/actors/${item.slug}`,
          organization: `/teams/${item.slug}`,
        };
        navigate(routeMap[item.entity_kind] || `/characters/${item.slug}`);
        return;
      }
      
      setResults(data || []);
    } catch (err) {
      setError(err.message || 'Search matrix failure.');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  return { query, setQuery, results, loading, error, executeSearch };
}
