import {
  type ReactNode,
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Song } from "../types";

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number; // 0–1
  duration: number; // seconds
  currentTime: number; // seconds
  volume: number; // 0–1
  queue: Song[];
}

export interface PlayerActions {
  play: (song: Song, queue?: Song[]) => void;
  pause: () => void;
  resume: () => void;
  togglePlay: (song?: Song, queue?: Song[]) => void;
  seek: (progress: number) => void;
  setVolume: (volume: number) => void;
  playNext: () => void;
  playPrev: () => void;
}

export type PlayerContextValue = PlayerState & PlayerActions;

export const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [queue, setQueue] = useState<Song[]>([]);

  // Init audio element once — volume captured as literal default value
  const initialVolume = 0.8;
  useEffect(() => {
    const audio = new Audio();
    audio.volume = initialVolume;
    audioRef.current = audio;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress(audio.duration > 0 ? audio.currentTime / audio.duration : 0);
    };
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.pause();
    };
    // audio element only initialized once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = useCallback((song: Song, newQueue?: Song[]) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = song.audioUrl;
    audio.load();
    audio.play().catch(console.error);
    setCurrentSong(song);
    setIsPlaying(true);
    setProgress(0);
    setCurrentTime(0);
    if (newQueue) setQueue(newQueue);
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const resume = useCallback(() => {
    audioRef.current?.play().catch(console.error);
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(
    (song?: Song, newQueue?: Song[]) => {
      if (song && currentSong?.id !== song.id) {
        play(song, newQueue);
      } else if (isPlaying) {
        pause();
      } else {
        resume();
      }
    },
    [currentSong, isPlaying, play, pause, resume],
  );

  const seek = useCallback((prog: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = prog * audio.duration;
    setProgress(prog);
  }, []);

  const setVolume = useCallback((vol: number) => {
    if (audioRef.current) audioRef.current.volume = vol;
    setVolumeState(vol);
  }, []);

  const playNext = useCallback(() => {
    if (!currentSong || queue.length === 0) return;
    const idx = queue.findIndex((s) => s.id === currentSong.id);
    const next = queue[idx + 1];
    if (next) play(next, queue);
  }, [currentSong, queue, play]);

  const playPrev = useCallback(() => {
    if (!currentSong || queue.length === 0) return;
    const idx = queue.findIndex((s) => s.id === currentSong.id);
    const prev = queue[idx - 1];
    if (prev) play(prev, queue);
  }, [currentSong, queue, play]);

  const value: PlayerContextValue = {
    currentSong,
    isPlaying,
    progress,
    duration,
    currentTime,
    volume,
    queue,
    play,
    pause,
    resume,
    togglePlay,
    seek,
    setVolume,
    playNext,
    playPrev,
  };

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}
