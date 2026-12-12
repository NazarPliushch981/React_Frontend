import { useState } from "react";
import { Link } from "react-router-dom";
import TrackRow from "../components/TrackRow";
import { albums, artists } from "../data/music";

function Search() {
  const [query, setQuery] = useState("");
  const searchTerm = query.trim().toLowerCase();

  // ищем по именам, жанрам, названиям и годам
  const matchingArtists = searchTerm
    ? artists.filter((artist) =>
        `${artist.name} ${artist.genre}`.toLowerCase().includes(searchTerm)
      )
    : [];

  const matchingAlbums = searchTerm
    ? albums.filter((album) => {
        const artist = artists.find((item) => item.id === album.artistId);
        return `${album.title} ${album.year} ${artist?.name ?? ""}`
          .toLowerCase()
          .includes(searchTerm);
      })
    : [];

  const matchingTracks = searchTerm
    ? albums.flatMap((album) => {
        const artist = artists.find((item) => item.id === album.artistId);
        return album.tracks.flatMap((track, trackIndex) =>
          `${track.title} ${album.title} ${artist?.name ?? ""}`
            .toLowerCase()
            .includes(searchTerm)
            ? [{ album, track, trackIndex }]
            : []
        );
      })
    : [];

  const hasResults =
    matchingArtists.length > 0 ||
    matchingAlbums.length > 0 ||
    matchingTracks.length > 0;

  return (
    <div className="page">
      <h1>Search</h1>
      <p>Find your favorite music.</p>

      <input
        className="search-input"
        type="text"
        placeholder="Search songs, artists, albums..."
        aria-label="Search songs, artists, albums"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {searchTerm && !hasResults && <p>No results found.</p>}

      {matchingArtists.length > 0 && (
        <section>
          <h2 className="details-title">Artists</h2>
          <div className="music-grid">
            {matchingArtists.map((artist) => (
              <Link
                key={artist.id}
                to={`/artists/${artist.id}`}
                className="music-card"
              >
                <div
                  className="artist-cover"
                  style={{ backgroundColor: artist.color }}
                >
                  {artist.name.charAt(0)}
                </div>
                <h3>{artist.name}</h3>
                <p>{artist.genre}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {matchingAlbums.length > 0 && (
        <section>
          <h2 className="details-title">Albums</h2>
          <div className="music-grid">
            {matchingAlbums.map((album) => {
              const artist = artists.find((item) => item.id === album.artistId);

              return (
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
                  <p>{artist?.name}</p>
                  <p>{album.year}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {matchingTracks.length > 0 && (
        <section>
          <h2 className="details-title">Tracks</h2>
          <div className="track-list">
            {matchingTracks.map(({ album, track, trackIndex }) => (
              <TrackRow
                key={`${album.id}-${track.title}-${trackIndex}`}
                albumId={album.id}
                trackIndex={trackIndex}
                marker="♫"
                title={track.title}
                duration={track.duration}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Search;