import { useState } from "react";
import { usePlayer } from "../context/PlayerContext";

function Player() {
  // состояние плеера общее для страниц с треками
  const {
    currentTrack,
    isPlaying,
    previousTrack,
    togglePlayback,
    nextTrack,
  } = usePlayer();
  // громкость хранится только в интерфейсе, пока не подключено аудио
  const [volume, setVolume] = useState(50);
  // на нуле показываем значок выключенного звука
  const volumeIcon = volume === 0 ? "🔇" : "🔊";

  // громкость можно менять и тогда, когда песня не выбрана
  return (
    <footer className="player">
      <div className="track-info">
        <div className="track-cover">♫</div>

        <div>
          <p>{currentTrack?.title ?? "No track selected"}</p>
          <small>
            {currentTrack
              ? `${currentTrack.artistName} · ${currentTrack.albumTitle}`
              : "Select a song"}
          </small>
        </div>
      </div>

      <div className="player-center">
        <div className="player-buttons">
          <button
            aria-label="Previous track"
            disabled={!currentTrack}
            onClick={previousTrack}
          >
            ⏮
          </button>
          <button
            className="play-button"
            aria-label={isPlaying ? "Pause demo playback" : "Play demo playback"}
            title="Demo controls do not play audio"
            disabled={!currentTrack}
            onClick={togglePlayback}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button
            aria-label="Next track"
            disabled={!currentTrack}
            onClick={nextTrack}
          >
            ⏭
          </button>
        </div>

        <div className="progress">
          <small>0:00</small>
          <input type="range" value={0} disabled />
          <small>0:00</small>
        </div>
      </div>

      <div className="volume">
        <span>{volumeIcon}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={volume}
          aria-label="Volume"
          onChange={(event) => setVolume(event.currentTarget.valueAsNumber)}
        />
      </div>
    </footer>
  );
}

export default Player;