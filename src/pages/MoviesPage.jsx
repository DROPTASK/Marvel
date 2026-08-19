import React, { useMemo } from 'react';
import { useEntity } from '../hooks/useEntity';
import { getMedia, getSagasAndPhases } from '../api/media';
import SagaBanner from '../components/movies/SagaBanner';
import PhaseGroup from '../components/movies/PhaseGroup';
import Loader from '../components/shared/Loader';
import DiagonalDivider from '../components/layout/DiagonalDivider';

export default function MoviesPage() {
  const { data: media, loading: mediaLoading, error: mediaError } = useEntity(getMedia);
  const { data: phases, loading: phasesLoading } = useEntity(getSagasAndPhases);

  const groupedMedia = useMemo(() => {
    if (!media || !phases) return {};
    const groups = {};
    phases.forEach(p => { groups[p.id] = { ...p, mediaList: [] }; });
    media.forEach(m => {
      if (m.saga_phase_id && groups[m.saga_phase_id]) {
        groups[m.saga_phase_id].mediaList.push(m);
      }
    });
    return Object.values(groups).sort((a, b) => a.order_index - b.order_index);
  }, [media, phases]);

  if (mediaLoading || phasesLoading) return <Loader message="ACCESSING MEDIA ARCHIVES..." />;
  if (mediaError) return <div className="hud-error-banner">{mediaError}</div>;

  return (
    <div className="page-container movies-page">
      <SagaBanner 
        title="CINEMATIC ARCHIVES" 
        eraSpan="EARTH-199999 MAINLINE" 
      />
      <DiagonalDivider />
      
      {groupedMedia.map(phase => (
        phase.mediaList.length > 0 && (
          <PhaseGroup 
            key={phase.id} 
            phaseName={phase.name} 
            mediaList={phase.mediaList} 
          />
        )
      ))}
    </div>
  );
}
