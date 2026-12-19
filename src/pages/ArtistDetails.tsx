import { Link, useParams } from "react-router-dom";
import TrackRow from "../components/TrackRow";
import { artists, albums, artistImages, albumImages } from "../data/music";

function ArtistDetails() {
  const { id } = useParams();

  const artist = artists.find(
    (artist) => artist.id === Number(id)
  );

  if (!artist) {
    return <h1>Artist not found</h1>;
  }

  const artistAlbums = albums.filter(
    (album) => album.artistId === artist.id
  );

  // строки треков подключены к демо-плееру и активному плейлисту
  return (
    <div className="page">
      <Link to="/artists" className="back-link">
         Back to artists
      </Link>
      <div className="details-banner">

      <div className="artist-cover details-cover">
        <img
          src={artistImages[artist.id]}
          alt={artist.name}
        />
      </div>

        <div>
          <p>Artist</p>
          <h1>{artist.name}</h1>
          <p>{artist.genre}</p>
        </div>
      </div>

      <h2 className="details-title">Popular tracks</h2>

      <div className="track-list">
        {artistAlbums.flatMap((album) =>
          album.tracks.map((track, index) => (
            <TrackRow
              key={`${album.id}-${index}`}
              albumId={album.id}
              trackIndex={index}
              marker="♫"
              title={track.title}
              duration={track.duration}
            />
          ))
        )}
      </div>

      <h2 className="details-title">Albums</h2>

      <div className="music-grid">
        {artistAlbums.map((album) => (
          <Link
            key={album.id}
            to={`/albums/${album.id}`}
            className="music-card"
          >
            <div
              className="album-cover"
              style={{ backgroundColor: album.color }}
            >
              ♫
            </div>

            <h3>{album.title}</h3>
            <p>{album.year}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ArtistDetails;