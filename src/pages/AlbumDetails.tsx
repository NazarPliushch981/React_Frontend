import { Link, useParams } from "react-router-dom";
import TrackRow from "../components/TrackRow";
import { albums, artists, albumImages } from "../data/music";

function AlbumDetails() {
  const { id } = useParams();

  const album = albums.find(
    (album) => album.id === Number(id)
  );

  if (!album) {
    return <h1>Album not found</h1>;
  }

  const artist = artists.find(
    (artist) => artist.id === album.artistId
  );

  // строки треков подключены к демо-плееру и активному плейлисту
  return (
    <div className="page">
      <Link to="/albums" className="back-link">
        ← Back to albums
      </Link>

      <div
        className="details-banner"
        style={{ backgroundColor: album.color }}
      >
        <div className="album-cover details-cover">
          <img
            src={albumImages[album.id]}
            alt={album.title}
          />
        </div>

        <div>
          <p>Album</p>
          <h1>{album.title}</h1>

          <Link to={`/artists/${album.artistId}`}>
            {artist?.name}
          </Link>

          <p>
            {album.year} · {album.tracks.length} songs
          </p>
        </div>
      </div>

      <h2 className="details-title">Tracks</h2>

      <div className="track-list">
        <div className="track-row track-heading">
          <span>#</span>
          <span>Title</span>
          <span>Duration</span>
        </div>

        {album.tracks.map((track, index) => (
          <TrackRow
            key={`${album.id}-${index}`}
            albumId={album.id}
            trackIndex={index}
            marker={index + 1}
            title={track.title}
            duration={track.duration}
          />
        ))}
      </div>
    </div>
  );
}

export default AlbumDetails;