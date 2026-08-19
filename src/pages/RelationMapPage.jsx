import React from 'react';
import { useEntity } from '../hooks/useEntity';
import { getRelationGraph } from '../api/relations';
import RelationGraph from '../components/relations/RelationGraph';
import Loader from '../components/shared/Loader';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function RelationMapPage() {
  const { data: graphData, loading, error } = useEntity(getRelationGraph);

  return (
    <div className="page-container relation-map-page">
      <h1 className="page-title">INTER-ENTITY RELATION MAP</h1>
      <p className="page-desc">Force-directed visualization of familial, romantic, adversarial, and allied connections across the database.</p>
      <DiagonalDivider />
      
      {loading ? (
        <Loader message="CALCULATING VECTORS..." />
      ) : error ? (
        <div className="hud-error-banner">{error}</div>
      ) : (
        <div className="graph-container-wrapper">
          <RelationGraph graphData={graphData} />
        </div>
      )}
    </div>
  );
}
