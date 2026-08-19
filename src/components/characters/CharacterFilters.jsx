import React from 'react';

const ALIGNMENTS = ['all', 'hero', 'villain', 'anti-hero', 'neutral'];
const BEING_TYPES = ['all', 'organic', 'synthetic', 'ai', 'cosmic', 'symbiote'];

export default function CharacterFilters({ filters, onFilterChange, onReset }) {
  return (
    <div className="character-filters-bar">
      <div className="filter-group">
        <label>ALIGNMENT:</label>
        <div className="filter-pills">
          {ALIGNMENTS.map((align) => (
            <button
              key={align}
              type="button"
              className={`filter-btn ${filters.alignment === align ? 'active' : ''}`}
              onClick={() => onFilterChange('alignment', align)}
            >
              {align.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>BEING TYPE:</label>
        <select
          value={filters.being_type || 'all'}
          onChange={(e) => onFilterChange('being_type', e.target.value)}
          className="hud-select"
        >
          {BEING_TYPES.map((t) => (
            <option key={t} value={t}>
              {t.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <button type="button" onClick={onReset} className="filter-reset-btn">
        RESET FILTERS
      </button>
    </div>
  );
}
