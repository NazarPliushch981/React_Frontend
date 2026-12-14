import { useState } from "react";
import { usePlayer } from "../context/PlayerContext";

function Player() {
  // состояние плеера общее для страниц с треками
  const {
    currentTrack,
    queue,
    currentQueueTrackId,
    isPlaying,
    isShuffleEnabled,
    repeatMode,
    previousTrack,
    togglePlayback,
    nextTrack,
    playQueueTrack,
    toggleShuffle,
    cycleRepeatMode,
  } = usePlayer();
  // громкость хранится только в интерфейсе, пока не подключено аудио
  const [volume, setVolume] = useState(50);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  // на нуле показываем значок выключенного звука
  const volumeIcon = volume === 0 ? "🔇" : "🔊";

  // громкость можно менять и тогда, когда песня не выбрана
  return (
    <footer className="player">
      {isQueueOpen && (
        <section
          id="playback-queue"
          className="queue-popover"
          aria-label="Playback queue"
        >
          <div className="queue-popover-header">
            <h2>Up next · {queue.length}</h2>
            <button
              type="button"
              aria-label="Close playback queue"
              onClick={() => setIsQueueOpen(false)}
            >
              ×
            </button>
          </div>
          <ol className="queue-list">
            {queue.map(({ id, track }, index) => (
              <li key={id}>
                <button
                  type="button"
                  className={`queue-track${
                    currentQueueTrackId === id ? " is-current" : ""
                  }`}
                  aria-current={currentQueueTrackId === id ? "true" : undefined}
                  onClick={() => playQueueTrack(id)}
                >
                  <span className="queue-track-number">{index + 1}</span>
                  <span className="queue-track-info">
                    <strong>{track.title}</strong>
                    <small>
                      {track.artistName} · {track.albumTitle}
                    </small>
                  </span>
                  <span className="queue-track-duration">{track.duration}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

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
          <button
            type="button"
            className={`player-mode-button${
              isShuffleEnabled ? " is-active" : ""
            }`}
            aria-label={isShuffleEnabled ? "Turn shuffle off" : "Turn shuffle on"}
            aria-pressed={isShuffleEnabled}
            title="Shuffle"
            onClick={toggleShuffle}
          >
            🔀
          </button>
          <button
            type="button"
            className={`player-mode-button${
              repeatMode !== "off" ? " is-active" : ""
            }`}
            aria-label={`Repeat ${repeatMode}`}
            aria-pressed={repeatMode !== "off"}
            title={`Repeat ${repeatMode}`}
            onClick={cycleRepeatMode}
          >
            {repeatMode === "one" ? "↻¹" : "↻"}
          </button>
          <button
            type="button"
            className={`player-mode-button${isQueueOpen ? " is-active" : ""}`}
            aria-label="Toggle playback queue"
            aria-controls="playback-queue"
            aria-expanded={isQueueOpen}
            title="Playback queue"
            onClick={() => setIsQueueOpen((open) => !open)}
          >
            ☷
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