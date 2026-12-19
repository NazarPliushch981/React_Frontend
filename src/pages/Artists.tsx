import { Link } from "react-router-dom";
import { artists, artistImages } from "../data/music";

function Artists() {
  return (
    <div className="page">
      <h1>Artists</h1>
      <p>Discover your favorite artists.</p>

      <div className="music-grid">
        {artists.map((artist) => (
          <Link
            key={artist.id}
            to={`/artists/${artist.id}`}
            className="music-card"
          >
            <div
              className="artist-cover"
              style={{ backgroundColor: artist.color }}
            >
              <img
                src={artistImages[artist.id]}
                alt={artist.name}
              />
            </div>

            <h3>{artist.name}</h3>
            <p>{artist.genre}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Artists;