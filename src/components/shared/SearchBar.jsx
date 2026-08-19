import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { resolveSearch } from '../../api/search';

export default function SearchBar({ placeholder = 'SEARCH ARCHIVE...', onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const data = await resolveSearch(query);
        setResults(data || []);
        setIsOpen(true);
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        setIsLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (item) => {
    setIsOpen(false);
    setQuery('');
    if (onSelect) onSelect();

    // Map entity kind to URL route
    const routeMap = {
      character: `/characters/${item.slug}`,
      identity: `/characters/${item.slug}`,
      media: `/media/${item.slug}`,
      actor: `/actors/${item.slug}`,
      organization: `/teams/${item.slug}`,
    };

    navigate(routeMap[item.entity_kind] || `/characters/${item.slug}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      if (results.length > 0) {
        handleSelect(results[0]);
      } else {
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
        setIsOpen(false);
        if (onSelect) onSelect();
      }
    }
  };

  return (
    <div className="search-bar-container" ref={searchRef}>
      <div className="search-input-wrapper">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="search-input"
          aria-label="Search"
        />
        {isLoading && <span className="search-spinner" />}
      </div>

      {isOpen && results.length > 0 && (
        <ul className="search-dropdown" role="listbox">
          {results.map((item, index) => (
            <li
              key={`${item.entity_kind}-${item.slug}-${index}`}
              className="search-result-item"
              onClick={() => handleSelect(item)}
            >
              <span className={`entity-badge badge-${item.entity_kind}`}>
                {item.entity_kind.toUpperCase()}
              </span>
              <span className="entity-name">{item.name}</span>
              <span className="entity-slug">/{item.slug}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
