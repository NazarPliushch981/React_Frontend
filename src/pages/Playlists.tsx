import { useState, type ChangeEvent, type FormEvent } from "react";
import TrackRow from "../components/TrackRow";
import { usePlaylists, getTrackId } from "../context/PlaylistContext";
import { albums, artists } from "../data/music";

function Playlists() {
  const {
    playlists,
    activePlaylist,
    activePlaylistId,
    storageError,
    createPlaylist,
    renamePlaylist,
    selectPlaylist,
    toggleTrack,
  } = usePlaylists();
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [renameValue, setRenameValue] = useState(activePlaylist?.name ?? "");
  const [formError, setFormError] = useState<string | null>(null);
  const [trackSearch, setTrackSearch] = useState("");

  const catalogTracks = albums.flatMap((album) => {
    const artistName =
      artists.find((artist) => artist.id === album.artistId)?.name ??
      "Unknown artist";

    return album.tracks.map((track, trackIndex) => ({
      albumId: album.id,
      albumTitle: album.title,
      artistName,
      track,
      trackIndex,
    }));
  });

  // показываем только треки выбранного плейлиста
  const playlistTracks = activePlaylist
    ? albums.flatMap((album) =>
        album.tracks.flatMap((track, trackIndex) =>
          activePlaylist.trackIds.includes(getTrackId(album.id, trackIndex))
            ? [{ albumId: album.id, track, trackIndex }]
            : []
        )
      )
    : [];
  const searchQuery = trackSearch.trim().toLocaleLowerCase();
  const visibleTracks = catalogTracks.filter(
    ({ albumTitle, artistName, track }) => {
      const searchableText =
        `${track.title} ${artistName} ${albumTitle}`.toLocaleLowerCase();

      return searchableText.includes(searchQuery);
    }
  );

  // после создания сразу выбираем новый плейлист
  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const playlist = createPlaylist(newPlaylistName);
      setNewPlaylistName("");
      setRenameValue(playlist.name);
      setFormError(null);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : String(error)
      );
    }
  };

  // меняем имя активного плейлиста
  const handleRename = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!activePlaylist) {
      return;
    }

    try {
      renamePlaylist(activePlaylist.id, renameValue);
      setFormError(null);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : String(error)
      );
    }
  };

  // синхронизируем поле переименования с выбранным плейлистом
  const handlePlaylistChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextPlaylistId = event.target.value;
    const selectedPlaylist = playlists.find(
      (playlist) => playlist.id === nextPlaylistId
    );

    try {
      selectPlaylist(nextPlaylistId);
      setRenameValue(selectedPlaylist?.name ?? "");
      setFormError(null);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : String(error)
      );
    }
  };

  return (
    <div className="page">
      <h1>Your playlists</h1>
      <p>Your favorite music in one place.</p>

      {storageError && <p role="alert">{storageError}</p>}
      {formError && <p role="alert">{formError}</p>}

      <form className="playlist-form" onSubmit={handleCreate}>
        <input
          className="search-input"
          type="text"
          aria-label="New playlist name"
          placeholder="New playlist name"
          value={newPlaylistName}
          onChange={(event) => setNewPlaylistName(event.target.value)}
        />
        <button
          className="playlist-action-button"
          type="submit"
          disabled={!newPlaylistName.trim()}
        >
          Create playlist
        </button>
      </form>

      {playlists.length === 0 ? (
        <p className="section">
          Create a playlist first, then add tracks from the catalog below.
        </p>
      ) : (
        <>
          <label className="playlist-label" htmlFor="active-playlist">
            Active playlist
          </label>
          <select
            id="active-playlist"
            className="search-input playlist-select"
            value={activePlaylistId}
            onChange={handlePlaylistChange}
          >
            {playlists.map((playlist) => (
              <option key={playlist.id} value={playlist.id}>
                {playlist.name}
              </option>
            ))}
          </select>

          <form className="playlist-form" onSubmit={handleRename}>
            <input
              className="search-input"
              type="text"
              aria-label="Rename active playlist"
              placeholder="Playlist name"
              value={renameValue}
              onChange={(event) => setRenameValue(event.target.value)}
            />
            <button
              className="playlist-action-button"
              type="submit"
              disabled={!activePlaylist || !renameValue.trim()}
            >
              Rename playlist
            </button>
          </form>

          <section>
            <h2 className="details-title">
              {activePlaylist?.name} · {playlistTracks.length}{" "}
              {playlistTracks.length === 1 ? "track" : "tracks"}
            </h2>
            {playlistTracks.length === 0 ? (
              <p>
                No tracks yet. Add tracks from Search, Artists, or Albums.
              </p>
            ) : (
              <div className="track-list">
                {playlistTracks.map(({ albumId, track, trackIndex }) => (
                  <TrackRow
                    key={getTrackId(albumId, trackIndex)}
                    albumId={albumId}
                    trackIndex={trackIndex}
                    marker="♫"
                    title={track.title}
                    duration={track.duration}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      <section className="playlist-library">
        <h2 className="details-title">Add tracks to your playlist</h2>
        <input
          className="search-input playlist-track-search"
          type="search"
          aria-label="Search tracks to add"
          placeholder="Search by track, artist, or album"
          value={trackSearch}
          onChange={(event) => setTrackSearch(event.target.value)}
        />
        {!activePlaylist && (
          <p className="playlist-library-empty">
            Create a playlist to enable the Add buttons.
          </p>
        )}
        {visibleTracks.length === 0 ? (
          <p className="playlist-library-empty">
            No catalog tracks match your search.
          </p>
        ) : (
          <ul className="playlist-library-list">
            {visibleTracks.map(
              ({ albumId, albumTitle, artistName, track, trackIndex }) => {
                const isAdded =
                  activePlaylist?.trackIds.includes(
                    getTrackId(albumId, trackIndex)
                  ) ?? false;
                const addButtonLabel = activePlaylist
                  ? `${isAdded ? "Already added" : "Add"} ${track.title} to ${activePlaylist.name}`
                  : `Create a playlist to add ${track.title}`;

                return (
                  <li key={getTrackId(albumId, trackIndex)}>
                    <div className="playlist-library-track">
                      <strong>{track.title}</strong>
                      <small>
                        {artistName} · {albumTitle} · {track.duration}
                      </small>
                    </div>
                    <button
                      className="playlist-add-button"
                      type="button"
                      aria-label={addButtonLabel}
                      disabled={!activePlaylist || isAdded}
                      onClick={() =>
                        toggleTrack(getTrackId(albumId, trackIndex))
                      }
                    >
                      {isAdded ? "Added" : "Add"}
                    </button>
                  </li>
                );
              }
            )}
          </ul>
        )}
      </section>
    </div>
  );
}

export default Playlists;