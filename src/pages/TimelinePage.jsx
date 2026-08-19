import React from 'react';
import { useEntity } from '../hooks/useEntity';
import { getTimelineEras } from '../api/events';
import TimelineAxis from '../components/timeline/TimelineAxis';
import Loader from '../components/shared/Loader';

export default function TimelinePage() {
  const { data: timelineData, loading, error } = useEntity(getTimelineEras);

  return (
    <div className="page-container timeline-page">
      <h1 className="page-title">EARTH'S CHRONOLOGY</h1>
      <p className="page-desc">Sequential record of significant events from the Big Bang through the modern era.</p>
      
      {loading ? <Loader message="ASSEMBLING CHRONOLOGY..." /> : error ? <div className="hud-error-banner">{error}</div> : (
        <TimelineAxis timelineData={timelineData} />
      )}
    </div>
  );
}
