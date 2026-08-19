import React, { useEffect, useState } from 'react';
import { getUniverses, getVariantGroups } from '../api/events';
import Loader from '../components/shared/Loader';
import ParallelogramPanel from '../components/layout/ParallelogramPanel';
import DiagonalDivider from '../components/layout/DiagonalDivider';
import Tag from '../components/shared/Tag';

export default function MultiversePage() {
  const [data, setData] = useState({ universes: [], variantGroups: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getUniverses(), getVariantGroups()])
      .then(([uniRes, varRes]) => {
        setData({ universes: uniRes || [], variantGroups: varRes || [] });
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader message="CALIBRATING MULTIVERSAL SENSORS..." />;
  if (error) return <div className="hud-error-banner">{error}</div>;

  return (
    <div className="page-container multiverse-page">
      <h1 className="page-title">MULTIVERSE & VARIANTS</h1>
      <p className="page-desc">TVA designated branches, alternate dimensions, and identified variant clusters.</p>
      <DiagonalDivider />
      
      <div className="multiverse-layout">
        <section className="universes-list">
          <h3 className="section-subtitle">KNOWN REALITIES</h3>
          <div className="universe-grid">
            {data.universes.map(u => (
              <ParallelogramPanel key={u.id} className="universe-card" accent={u.is_primary_mcu ? 'gold' : 'muted'}>
                <h4>{u.code}</h4>
                <p>{u.name}</p>
                {u.is_primary_mcu && <Tag label="SACRED TIMELINE" variant="gold" size="sm" />}
              </ParallelogramPanel>
            ))}
          </div>
        </section>

        <section className="variants-list">
          <h3 className="section-subtitle">NEXUS CONCEPTS (VARIANT GROUPS)</h3>
          <div className="variant-grid">
            {data.variantGroups.map(vg => (
              <ParallelogramPanel key={vg.id} className="variant-card">
                <h4>{vg.concept_name}</h4>
                <p>{vg.description}</p>
              </ParallelogramPanel>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
