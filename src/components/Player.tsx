import { usePlayer } from "../context/PlayerContext";

function Player() {
  const {
    currentTrack,
    isPlaying,
    previousTrack,
    togglePlayback,
    nextTrack,
  } = usePlayer();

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
        <span>🔊</span>
        <input type="range" defaultValue={50} disabled />
      </div>
    </footer>
  );
}

export default Player;