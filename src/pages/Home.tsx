import { useState } from "react";
import { Link } from "react-router-dom";

import {
  albums,
  artists,
  albumImages,
  artistImages,
} from "../data/music";

type Mood = {
  name: string;
  icon: string;
  albums: number[];
};

const moods = [
  { name: "Happy", icon: "☼", albums: [2, 4] },
  { name: "Sad", icon: "☂", albums: [1, 3] },
  { name: "Love", icon: "♡", albums: [1, 2] },
  { name: "Energy", icon: "ϟ", albums: [2, 4] },
  { name: "Chill", icon: "☾", albums: [2, 3] },
];

function Home() {
  const newAlbums = [...albums]
    .sort((a, b) => b.year - a.year)
    .slice(0, 4);

  const [recommendedAlbums, setRecommendedAlbums] =
    useState(albums.slice(0, 3));

  const [selectedMood, setSelectedMood] = useState("");

  function selectMood(mood: Mood) {
    setSelectedMood(mood.name);

    setRecommendedAlbums(
      albums.filter((album) => mood.albums.includes(album.id))
    );
  }

  function refreshRecommendations() {
    setSelectedMood("");

    const shuffled = [...albums];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = temp;
    }

    setRecommendedAlbums(shuffled.slice(0, 3));
  }

  function renderAlbum(album: (typeof albums)[number]) {
    const artist = artists.find(
      (artist) => artist.id === album.artistId
    );

    return (
      <Link
        key={album.id}
        to={`/albums/${album.id}`}
        className="home-album"
      >
        <div
          className="home-cover"
          style={{ backgroundColor: album.color }}
        >
          {albumImages[album.id] && (
            <img
              src={albumImages[album.id]}
              alt={album.title}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
        </div>

        <h3>{album.title}</h3>
        <p>{artist?.name}</p>
        <p>{album.year}</p>
      </Link>
    );
  }

  return (
    <div className="page home-page">
      <div className="home-banner">
        <div>
          <p>Discover music</p>
          <h1>Find your next favorite album</h1>
          <Link to="/albums" className="home-banner-link">
            Explore albums
          </Link>
        </div>
      </div>

      <section className="home-section">
        <h2>Music for your mood</h2>

        <div className="home-moods">
          {moods.map((mood) => (
            <button
              key={mood.name}
              onClick={() => selectMood(mood)}
              aria-pressed={selectedMood === mood.name}
              className={
                selectedMood === mood.name
                  ? "home-mood selected"
                  : "home-mood"
              }
            >
              <span className="home-mood-icon">
                {mood.icon}
              </span>
              <span>{mood.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-heading">
          <h2>Recommended for you</h2>

          <button onClick={refreshRecommendations}>
            Refresh
          </button>
        </div>

        {selectedMood && (
          <p className="home-selected-mood">
            Mood: {selectedMood}
          </p>
        )}

        <div className="home-albums">
          {recommendedAlbums.map(renderAlbum)}
        </div>
      </section>

      <section className="home-section">
        <div className="home-heading">
          <h2>New releases</h2>

          <Link to="/albums">Show all &gt;</Link>
        </div>

        <div className="home-albums">
          {newAlbums.map(renderAlbum)}
        </div>
      </section>

      <section className="home-section">
        <div className="home-heading">
          <h2>Popular artists</h2>

          <Link to="/artists">Show all &gt;</Link>
        </div>

        <div className="home-artists">
          {artists.map((artist) => (
            <Link
              key={artist.id}
              to={`/artists/${artist.id}`}
              className="home-artist"
            >
              <div
                className="home-artist-photo"
                style={{ backgroundColor: artist.color }}
              >
                {artist.name.charAt(0)}

                {artistImages[artist.id] && (
                  <img
                    src={artistImages[artist.id]}
                    alt={artist.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </div>

              <h3>{artist.name}</h3>
              <p>{artist.genre}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
