'use client';

import { useState } from 'react';
import type { Episode } from '../lib/episodes';

export default function EpisodePlayer({ episode }: { episode: Episode }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="watch-player-box">
      <div className={`watch-player-frame ${episode.aspect === 'video' ? 'aspect-video' : 'aspect-4-3'}`}>
        <img src={episode.image} alt={episode.alt} />
        <div className="media-overlay">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause episode' : 'Play episode'}
            className="play-medallion"
          >
            <span className="material-symbols-outlined ms-fill" style={{ fontSize: 30 }} aria-hidden="true">
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>
        </div>
      </div>
      <div className="watch-player-controls">
        <span className="mono-sm" style={{ color: 'var(--on-surface)' }}>
          {episode.currentTime} / {episode.time}
        </span>
        <span className="mono-sm" style={{ color: 'var(--primary)', textTransform: 'uppercase' }}>
          {isPlaying ? 'Playing Preview' : 'Ready'}
        </span>
      </div>
    </div>
  );
}
