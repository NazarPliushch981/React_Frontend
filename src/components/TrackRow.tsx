import { usePlayer } from "../context/PlayerContext";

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
  const { playTrack } = usePlayer();

  return (
    <button
      type="button"
      className="track-row track-row-button"
      aria-label={`Select ${title}`}
      onClick={() => playTrack(albumId, trackIndex)}
    >
      <span>{marker}</span>
      <span>{title}</span>
      <span>{duration}</span>
    </button>
  );
}

export default TrackRow;
