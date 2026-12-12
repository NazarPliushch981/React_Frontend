import { createContext, useContext, useState, type ReactNode } from "react";
import { albums, artists } from "../data/music";

type CatalogTrack = {
  albumId: number;
  trackIndex: number;
  albumTitle: string;
  artistName: string;
  title: string;
  duration: string;
};

type PlayerContextValue = {
  currentTrack: CatalogTrack | null;
  isPlaying: boolean;
  playTrack: (albumId: number, trackIndex: number) => void;
  togglePlayback: () => void;
  previousTrack: () => void;
  nextTrack: () => void;
};

// объединяем каталог в один порядок для перехода между треками
const catalogTracks: CatalogTrack[] = albums.flatMap((album) => {
  const artistName =
    artists.find((artist) => artist.id === album.artistId)?.name ??
    "Unknown artist";

  return album.tracks.map((track, trackIndex) => ({
    albumId: album.id,
    trackIndex,
    albumTitle: album.title,
    artistName,
    title: track.title,
    duration: track.duration,
  }));
});

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(
    null
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const currentTrack =
    currentTrackIndex === null ? null : catalogTracks[currentTrackIndex] ?? null;

  const playTrack = (albumId: number, trackIndex: number) => {
    const catalogIndex = catalogTracks.findIndex(
      (track) => track.albumId === albumId && track.trackIndex === trackIndex
    );

    if (catalogIndex === -1) {
      throw new Error(
        `Track ${trackIndex} in album ${albumId} is not in the player catalog.`
      );
    }

    setCurrentTrackIndex(catalogIndex);
    setIsPlaying(true);
  };

  // переключаем треки по кругу на границах каталога
  const moveTrack = (direction: -1 | 1) => {
    if (currentTrackIndex === null || catalogTracks.length === 0) {
      return;
    }

    setCurrentTrackIndex((index) =>
      index === null
        ? null
        : (index + direction + catalogTracks.length) % catalogTracks.length
    );
  };

  const togglePlayback = () => {
    if (currentTrackIndex !== null) {
      setIsPlaying((playing) => !playing);
    }
  };

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        playTrack,
        togglePlayback,
        previousTrack: () => moveTrack(-1),
        nextTrack: () => moveTrack(1),
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider.");
  }

  return context;
}
