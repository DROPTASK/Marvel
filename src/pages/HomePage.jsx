import React from 'react';
import { Link } from 'react-router-dom';
import SagaBanner from '../components/movies/SagaBanner';
import ParallelogramPanel from '../components/layout/ParallelogramPanel';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function HomePage() {
  return (
    <div className="page-container home-page">
      <SagaBanner 
        title="THE MULTIVERSE SAGA" 
        eraSpan="PHASES 4, 5 & 6" 
        description="The current overarching storyline of the Marvel Cinematic Universe, dealing with alternate realities, incursions, and temporal divergence."
      />
      
      <DiagonalDivider label="DATABASE ACCESS POINTS" />
      
      <div className="home-grid">
        <Link to="/characters" className="home-card-link">
          <ParallelogramPanel interactive accent="red" className="home-dashboard-card">
            <h3>REGISTRY OF BEINGS</h3>
            <p>Access records of all organic, synthetic, and cosmic entities across documented realities.</p>
          </ParallelogramPanel>
        </Link>
        
        <Link to="/doomsday" className="home-card-link">
          <ParallelogramPanel interactive accent="muted" className="home-dashboard-card">
            <h3>DOOMSDAY TRACKER</h3>
            <p>Monitor casualty reports, resurrection events, and the victims of the 2018 Decimation.</p>
          </ParallelogramPanel>
        </Link>
        
        <Link to="/relations" className="home-card-link">
          <ParallelogramPanel interactive accent="gold" className="home-dashboard-card">
            <h3>RELATION MAP</h3>
            <p>Analyze an interactive force-graph of alliances, rivalries, and bloodlines.</p>
          </ParallelogramPanel>
        </Link>
      </div>
    </div>
  );
}
