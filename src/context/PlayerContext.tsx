import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { albums, artists } from "../data/music";

type CatalogTrack = {
  albumId: number;
  trackIndex: number;
  albumTitle: string;
  artistName: string;
  title: string;
  duration: string;
};

export type QueueTrack = {
  id: string;
  order: number;
  track: CatalogTrack;
};

export type RepeatMode = "off" | "all" | "one";

type PlayerContextValue = {
  currentTrack: CatalogTrack | null;
  queue: QueueTrack[];
  currentQueueTrackId: string | null;
  isPlaying: boolean;
  isShuffleEnabled: boolean;
  repeatMode: RepeatMode;
  playTrack: (albumId: number, trackIndex: number) => void;
  playQueueTrack: (queueTrackId: string) => void;
  addToQueue: (albumId: number, trackIndex: number) => void;
  togglePlayback: () => void;
  previousTrack: () => void;
  nextTrack: () => void;
  toggleShuffle: () => void;
  cycleRepeatMode: () => void;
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

function shuffleTracks(tracks: QueueTrack[]) {
  const shuffled = [...tracks];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const nextQueueTrackId = useRef(0);
  const [queue, setQueue] = useState<QueueTrack[]>(() =>
    catalogTracks.map((track, index) => ({
      id: `catalog-${index}`,
      order: index,
      track,
    }))
  );
  const [currentQueueTrackId, setCurrentQueueTrackId] = useState<string | null>(
    null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffleEnabled, setIsShuffleEnabled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>("off");

  const currentQueueTrack =
    queue.find((item) => item.id === currentQueueTrackId) ?? null;
  const currentTrack = currentQueueTrack?.track ?? null;

  const playTrack = (albumId: number, trackIndex: number) => {
    const queueTrack = queue.find(
      (item) =>
        item.track.albumId === albumId &&
        item.track.trackIndex === trackIndex &&
        item.id.startsWith("catalog-")
    );

    if (!queueTrack) {
      throw new Error(
        `Track ${trackIndex} in album ${albumId} is not in the player queue.`
      );
    }

    setCurrentQueueTrackId(queueTrack.id);
    setIsPlaying(true);
  };

  const playQueueTrack = (queueTrackId: string) => {
    if (!queue.some((item) => item.id === queueTrackId)) {
      throw new Error(`Queue track ${queueTrackId} does not exist.`);
    }

    setCurrentQueueTrackId(queueTrackId);
    setIsPlaying(true);
  };

  const addToQueue = (albumId: number, trackIndex: number) => {
    const track = catalogTracks.find(
      (track) => track.albumId === albumId && track.trackIndex === trackIndex
    );

    if (!track) {
      throw new Error(
        `Track ${trackIndex} in album ${albumId} is not in the player catalog.`
      );
    }

    const queueTrackId = `queued-${nextQueueTrackId.current}`;
    nextQueueTrackId.current += 1;

    setQueue((currentQueue) => [
      ...currentQueue,
      {
        id: queueTrackId,
        order:
          currentQueue.reduce(
            (highestOrder, item) => Math.max(highestOrder, item.order),
            -1
          ) + 1,
        track,
      },
    ]);
  };

  const moveTrack = (direction: -1 | 1) => {
    const currentIndex = queue.findIndex(
      (item) => item.id === currentQueueTrackId
    );

    if (currentIndex === -1 || queue.length === 0) {
      return;
    }

    if (direction === 1 && repeatMode === "one") {
      setIsPlaying(true);
      return;
    }

    const nextIndex = currentIndex + direction;

    if (nextIndex >= 0 && nextIndex < queue.length) {
      setCurrentQueueTrackId(queue[nextIndex].id);
      setIsPlaying(true);
      return;
    }

    if (repeatMode === "all") {
      setCurrentQueueTrackId(
        direction === 1 ? queue[0].id : queue[queue.length - 1].id
      );
      setIsPlaying(true);
      return;
    }

    if (direction === 1 && repeatMode === "off") {
      setIsPlaying(false);
    }
  };

  const togglePlayback = () => {
    if (currentQueueTrackId !== null) {
      setIsPlaying((playing) => !playing);
    }
  };

  const toggleShuffle = () => {
    setQueue((currentQueue) => {
      if (isShuffleEnabled) {
        return [...currentQueue].sort((first, second) =>
          first.order === second.order
            ? first.id.localeCompare(second.id)
            : first.order - second.order
        );
      }

      const currentIndex = currentQueue.findIndex(
        (item) => item.id === currentQueueTrackId
      );
      const playedTracks =
        currentIndex === -1 ? [] : currentQueue.slice(0, currentIndex + 1);
      const upcomingTracks =
        currentIndex === -1
          ? currentQueue
          : currentQueue.slice(currentIndex + 1);

      return [...playedTracks, ...shuffleTracks(upcomingTracks)];
    });
    setIsShuffleEnabled((enabled) => !enabled);
  };

  const cycleRepeatMode = () => {
    setRepeatMode((mode) =>
      mode === "off" ? "all" : mode === "all" ? "one" : "off"
    );
  };

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        queue,
        currentQueueTrackId,
        isPlaying,
        isShuffleEnabled,
        repeatMode,
        playTrack,
        playQueueTrack,
        addToQueue,
        togglePlayback,
        previousTrack: () => moveTrack(-1),
        nextTrack: () => moveTrack(1),
        toggleShuffle,
        cycleRepeatMode,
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
