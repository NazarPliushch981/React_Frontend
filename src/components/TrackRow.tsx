import { usePlayer } from "../context/PlayerContext";
import { getTrackId, usePlaylists } from "../context/PlaylistContext";

type TrackRowProps = {
  albumId: number;
  trackIndex: number;
  marker: string | number;
  title: string;
  duration: string;
};

function TrackRow({
  albumId,
  trackIndex,
  marker,
  title,
  duration,
}: TrackRowProps) {
  const { playTrack, addToQueue } = usePlayer();
  const { activePlaylist, toggleTrack } = usePlaylists();
  const trackId = getTrackId(albumId, trackIndex);
  const isAdded = activePlaylist?.trackIds.includes(trackId) ?? false;

  // выбор трека включает демо-плеер, отдельная кнопка меняет плейлист
  return (
    <div className="track-row">
      <button
        type="button"
        className="track-row-main"
        aria-label={`Select ${title}`}
        onClick={() => playTrack(albumId, trackIndex)}
      >
        <span>{marker}</span>
        <span>{title}</span>
        <span>{duration}</span>
      </button>
      <button
        type="button"
        className="track-queue-button"
        aria-label={`Add ${title} to playback queue`}
        title="Add to playback queue"
        onClick={() => addToQueue(albumId, trackIndex)}
      >
        Queue
      </button>
      <button
        type="button"
        className="track-playlist-button"
        aria-label={
          activePlaylist
            ? `${isAdded ? "Remove" : "Add"} ${title} ${
                isAdded ? "from" : "to"
              } ${activePlaylist.name}`
            : "Create or select a playlist before adding tracks"
        }
        title={
          activePlaylist
            ? `${isAdded ? "Remove from" : "Add to"} ${activePlaylist.name}`
            : "Create or select a playlist first"
        }
        disabled={!activePlaylist}
        onClick={() => toggleTrack(trackId)}
      >
        {isAdded ? "Remove" : "Add"}
      </button>
    </div>
  );
}

export default TrackRow;
