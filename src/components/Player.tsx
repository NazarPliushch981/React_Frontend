function Player() {
  return (
    <footer className="player">
      <div className="track-info">
        <div className="track-cover">♫</div>

        <div>
          <p>No track selected</p>
          <small>Select a song</small>
        </div>
      </div>

      <div className="player-center">
        <div className="player-buttons">
          <button disabled>⏮</button>
          <button className="play-button" disabled>
            ▶
          </button>
          <button disabled>⏭</button>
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