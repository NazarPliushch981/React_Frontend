import { useState } from "react";
import { Link } from "react-router-dom";
import { albums, artists } from "../data/music";

function Home() {
  const newAlbums = [...albums].sort((a, b) => b.year - a.year).slice(0, 3);

  const [recommendedAlbums, setRecommendedAlbums] = useState(
    albums.slice(1, 4),
  );

  const [selectedMood, setSelectedMood] = useState("All");

  const moods = [
    { name: "Happy", icon: "☼" },
    { name: "Sad", icon: "☂" },
    { name: "Love", icon: "♡" },
    { name: "Energy", icon: "ϟ" },
    { name: "Chill", icon: "☾" },
  ];
  function selectMood(mood: string) {
    setSelectedMood(mood);

    let titles: string[] = [];

    if (mood === "Happy") {
      titles = ["Future Nostalgia", "Starboy"];
    } else if (mood === "Sad") {
      titles = ["After Hours", "Happier Than Ever"];
    } else if (mood === "Love") {
      titles = ["After Hours", "Happier Than Ever"];
    } else if (mood === "Energy") {
      titles = ["Starboy", "Future Nostalgia"];
    } else if (mood === "Chill") {
      titles = ["Happier Than Ever", "Starboy"];
    }

    const filteredAlbums = albums.filter((album) =>
      titles.includes(album.title),
    );

    setRecommendedAlbums(filteredAlbums);
  }

  function refreshRecommendations() {
    setSelectedMood("All");

    const shuffledAlbums = [...albums];

    for (let i = shuffledAlbums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      const temp = shuffledAlbums[i];
      shuffledAlbums[i] = shuffledAlbums[j];
      shuffledAlbums[j] = temp;
    }

    setRecommendedAlbums(shuffledAlbums.slice(0, 3));
  }

  return (
    <div className="page">
      <div className="welcome">
        <h1>Welcome to NextSpoteeq</h1>
        <p>Discover new albums and your favorite music.</p>

        <p className="home-stats">
          {albums.length} albums · {artists.length} artists
        </p>
      </div>

      <section className="section">
        <h2>Music for your mood</h2>

        <div className="mood-list">
          {moods.map((mood) => (
            <button
              key={mood.name}
              onClick={() => selectMood(mood.name)}
              className={
                selectedMood === mood.name
                  ? "mood-button active-mood"
                  : "mood-button"
              }
            >
              <span className="mood-icon">{mood.icon}</span>

              <span>{mood.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="home-section-header">
          <h2>New albums</h2>

          <Link to="/albums" className="show-all-link">
            Show all albums
          </Link>
        </div>

        <div className="music-grid">
          {newAlbums.map((album) => (
            <Link
              key={album.id}
              to={`/albums/${album.id}`}
              className="music-card home-album-card"
            >
              <div
                className="album-cover"
                style={{ backgroundColor: album.color }}
              >
                ♫
              </div>

              <h3>{album.title}</h3>

              <p>
                {artists.find((artist) => artist.id === album.artistId)?.name}
              </p>

              <p>{album.year}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="home-section-header">
          <h2>Recommended for you</h2>

          <button onClick={refreshRecommendations} className="refresh-button">
            Refresh
          </button>
        </div>

        {selectedMood !== "All" && <p>Selected mood: {selectedMood}</p>}

        <div className="music-grid">
          {recommendedAlbums.map((album) => (
            <Link
              key={album.id}
              to={`/albums/${album.id}`}
              className="music-card home-album-card"
            >
              <div
                className="album-cover"
                style={{ backgroundColor: album.color }}
              >
                ♫
              </div>

              <h3>{album.title}</h3>

              <p>
                {artists.find((artist) => artist.id === album.artistId)?.name}
              </p>

              <p>{album.year}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="home-section-header">
          <h2>Popular artists</h2>

          <Link to="/artists" className="show-all-link">
            Show all artists
          </Link>
        </div>

        <div className="music-grid">
          {artists.slice(0, 3).map((artist, index) => {
            const albumCount = albums.filter(
              (album) => album.artistId === artist.id,
            ).length;

            const colors = ["#85404b", "#39785b", "#65528c"];

            return (
              <div key={artist.id} className="music-card artist-card">
                <div
                  className="artist-avatar"
                  style={{ backgroundColor: colors[index] }}
                >
                  {artist.name.charAt(0)}
                </div>

                <h3>{artist.name}</h3>

                <p>
                  {albumCount} {albumCount === 1 ? "album" : "albums"}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;
