import React, { useState } from 'react';
import { useEntity } from '../hooks/useEntity';
import { getCharacters } from '../api/characters';
import CharacterGrid from '../components/characters/CharacterGrid';
import CharacterFilters from '../components/characters/CharacterFilters';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function CharactersPage() {
  const [filters, setFilters] = useState({ alignment: 'all', being_type: 'all' });
  const { data: characters, loading, error } = useEntity(getCharacters, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({ alignment: 'all', being_type: 'all' });
  };

  return (
    <div className="page-container characters-page">
      <h1 className="page-title">REGISTRY OF BEINGS</h1>
      <p className="page-desc">Comprehensive database of all organic, synthetic, and multiversal entities.</p>
      
      <CharacterFilters filters={filters} onFilterChange={handleFilterChange} onReset={handleReset} />
      <DiagonalDivider />
      <CharacterGrid characters={characters} loading={loading} error={error} />
    </div>
  );
}
