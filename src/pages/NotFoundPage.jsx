import React from 'react';
import { Link } from 'react-router-dom';
import ParallelogramButton from '../components/shared/ParallelogramButton';

export default function NotFoundPage() {
  return (
    <div className="page-container not-found-page">
      <div className="hud-404-container">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">REALITY NOT FOUND</h2>
        <p className="error-desc">
          The timeline you are attempting to access has been pruned by the Time Variance Authority, or the specific record does not exist in the Earth-199999 database.
        </p>
        <Link to="/">
          <ParallelogramButton variant="primary">RETURN TO SACRED TIMELINE</ParallelogramButton>
        </Link>
      </div>
    </div>
  );
}
