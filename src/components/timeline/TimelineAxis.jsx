import React from 'react';
import EraMarker from './EraMarker';
import TimelineEvent from './TimelineEvent';

export default function TimelineAxis({ timelineData = [] }) {
  return (
    <div className="timeline-axis-wrapper">
      <div className="central-chronology-line" />
      <div className="timeline-nodes-stream">
        {timelineData.map((block) => (
          <div key={block.era.id || block.era.name} className="timeline-era-block">
            <EraMarker
              eraName={block.era.name}
              startDisplay={block.era.start_display}
              endDisplay={block.era.end_display}
              description={block.era.description}
            />
            <div className="era-events-list">
              {block.events?.map((ev) => (
                <TimelineEvent key={ev.slug || ev.id} event={ev} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
