import { Link } from "react-router-dom";
import { albums, artists, albumImages } from "../data/music";

function Albums() {
  return (
    <div className="page">
      <h1>Albums</h1>
      <p>Explore your favorite albums.</p>

      <div className="music-grid">
        {albums.map((album) => (
          <Link
            key={album.id}
            to={`/albums/${album.id}`}
            className="music-card"
          >
          <div
            className="album-cover"
            style={{ backgroundColor: album.color }}
          >
            <img
              src={albumImages[album.id]}
              alt={album.title}
            />
          </div>

            <h3>{album.title}</h3>

            <p>
              {artists.find(
                (artist) => artist.id === album.artistId
              )?.name}
            </p>

            <p>{album.year}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Albums;