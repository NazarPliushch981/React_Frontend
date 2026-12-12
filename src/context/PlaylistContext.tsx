import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Playlist = {
  id: string;
  name: string;
  trackIds: string[];
};

type PlaylistState = {
  playlists: Playlist[];
  error: string | null;
  writable: boolean;
};

type PlaylistContextValue = {
  playlists: Playlist[];
  activePlaylist: Playlist | null;
  activePlaylistId: string;
  storageError: string | null;
  createPlaylist: (name: string) => Playlist;
  renamePlaylist: (id: string, name: string) => void;
  selectPlaylist: (id: string) => void;
  toggleTrack: (trackId: string) => void;
};

const STORAGE_KEY = "nextspoteeq-playlists";

const PlaylistContext = createContext<PlaylistContextValue | null>(null);

// один и тот же ключ помогает найти трек в каталоге и плейлисте
export function getTrackId(albumId: number, trackIndex: number) {
  return `${albumId}:${trackIndex}`;
}

// проверяем сохранённые данные до того, как использовать их в интерфейсе
function isStoredPlaylist(value: unknown): value is Playlist {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const playlist = value as Record<string, unknown>;

  return (
    typeof playlist.id === "string" &&
    typeof playlist.name === "string" &&
    Array.isArray(playlist.trackIds) &&
    playlist.trackIds.every((trackId) => typeof trackId === "string")
  );
}

function isStoredPlaylistList(value: unknown): value is Playlist[] {
  return Array.isArray(value) && value.every(isStoredPlaylist);
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

// загружаем плейлисты из браузера при запуске приложения
function loadPlaylistState(): PlaylistState {
  try {
    const storedPlaylists = window.localStorage.getItem(STORAGE_KEY);

    if (storedPlaylists === null) {
      return { playlists: [], error: null, writable: true };
    }

    const parsed: unknown = JSON.parse(storedPlaylists);

    if (!isStoredPlaylistList(parsed)) {
      throw new Error("Saved playlist data has an invalid format.");
    }

    return { playlists: parsed, error: null, writable: true };
  } catch (error) {
    return {
      playlists: [],
      error: `Could not load playlists: ${getErrorMessage(error)}`,
      writable: false,
    };
  }
}

export function PlaylistProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(loadPlaylistState);
  const [activePlaylistId, setActivePlaylistId] = useState(
    () => state.playlists[0]?.id ?? ""
  );

  // сохраняем изменения, только если чтение исходных данных прошло успешно
  useEffect(() => {
    if (!state.writable) {
      return;
    }

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state.playlists)
      );
      setState((current) =>
        current.error === null ? current : { ...current, error: null }
      );
    } catch (error) {
      setState((current) => ({
        ...current,
        error: `Could not save playlists: ${getErrorMessage(error)}`,
      }));
    }
  }, [state.playlists, state.writable]);

  const activePlaylist =
    state.playlists.find((playlist) => playlist.id === activePlaylistId) ?? null;

  // новый плейлист сразу становится активным
  const createPlaylist = (name: string) => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      throw new Error("Enter a playlist name.");
    }

    const playlist: Playlist = {
      id: crypto.randomUUID(),
      name: trimmedName,
      trackIds: [],
    };

    setState((current) => ({
      ...current,
      playlists: [...current.playlists, playlist],
      writable: true,
    }));
    setActivePlaylistId(playlist.id);

    return playlist;
  };

  // переименование оставляет список треков без изменений
  const renamePlaylist = (id: string, name: string) => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      throw new Error("Enter a playlist name.");
    }

    if (!state.playlists.some((playlist) => playlist.id === id)) {
      throw new Error("The selected playlist no longer exists.");
    }

    setState((current) => ({
      ...current,
      playlists: current.playlists.map((playlist) =>
        playlist.id === id ? { ...playlist, name: trimmedName } : playlist
      ),
      writable: true,
    }));
  };

  // выбираем только существующий плейлист
  const selectPlaylist = (id: string) => {
    if (!state.playlists.some((playlist) => playlist.id === id)) {
      throw new Error("Select an existing playlist.");
    }

    setActivePlaylistId(id);
  };

  // переключаем наличие трека в активном плейлисте
  const toggleTrack = (trackId: string) => {
    if (!activePlaylist) {
      throw new Error("Choose a playlist before changing its tracks.");
    }

    setState((current) => ({
      ...current,
      playlists: current.playlists.map((playlist) => {
        if (playlist.id !== activePlaylist.id) {
          return playlist;
        }

        const trackAlreadyAdded = playlist.trackIds.includes(trackId);

        return {
          ...playlist,
          trackIds: trackAlreadyAdded
            ? playlist.trackIds.filter((id) => id !== trackId)
            : [...playlist.trackIds, trackId],
        };
      }),
      writable: true,
    }));
  };

  return (
    <PlaylistContext.Provider
      value={{
        playlists: state.playlists,
        activePlaylist,
        activePlaylistId,
        storageError: state.error,
        createPlaylist,
        renamePlaylist,
        selectPlaylist,
        toggleTrack,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
}

export function usePlaylists() {
  const context = useContext(PlaylistContext);

  if (!context) {
    throw new Error("usePlaylists must be used within a PlaylistProvider.");
  }

  return context;
}
