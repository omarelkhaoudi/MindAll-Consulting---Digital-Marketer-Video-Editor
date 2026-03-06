'use client';

import { VideoSegment } from '@mindall/shared';

interface TimelineProps {
  segments: VideoSegment[];
  duration: number;
  currentTime: number;
  onSeek: (time: number) => void;
  onSelectSegment: (segmentId: string | null) => void;
}

export default function Timeline({
  segments,
  duration,
  currentTime,
  onSeek,
  onSelectSegment,
}: TimelineProps) {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const time = percentage * duration;
    onSeek(Math.max(0, Math.min(time, duration)));
  };

  return (
    <div className="p-4">
      <div className="relative h-24 bg-gray-700 rounded-lg cursor-pointer" onClick={handleClick}>
        {/* Time markers */}
        <div className="absolute inset-0 flex">
          {Array.from({ length: Math.ceil(duration / 10) + 1 }).map((_, i) => (
            <div
              key={i}
              className="absolute border-l border-gray-600"
              style={{ left: `${(i * 10 * 100) / duration}%` }}
            >
              <span className="absolute top-0 left-1 text-xs text-gray-400">
                {i * 10}s
              </span>
            </div>
          ))}
        </div>

        {/* Segments */}
        {segments.map((segment) => {
          const left = (segment.startTime / duration) * 100;
          const width = ((segment.endTime - segment.startTime) / duration) * 100;
          const isActive =
            currentTime >= segment.startTime && currentTime <= segment.endTime;

          return (
            <div
              key={segment.id}
              className={`absolute h-full rounded ${
                isActive ? 'bg-primary-500' : 'bg-primary-600/50'
              } border-2 border-primary-400 hover:bg-primary-400`}
              style={{
                left: `${left}%`,
                width: `${width}%`,
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSegment(segment.id);
              }}
            />
          );
        })}

        {/* Playhead */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
          style={{ left: `${(currentTime / duration) * 100}%` }}
        >
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-red-500" />
        </div>
      </div>
    </div>
  );
}
