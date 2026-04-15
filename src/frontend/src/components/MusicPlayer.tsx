import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Link } from "@tanstack/react-router";
import { Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { usePlayer } from "../hooks/use-player";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    progress,
    currentTime,
    duration,
    volume,
    pause,
    resume,
    seek,
    setVolume,
    playNext,
    playPrev,
  } = usePlayer();

  if (!currentSong) return null;

  return (
    <div
      data-ocid="player.panel"
      className="fixed bottom-0 left-0 right-0 z-50 glass-effect border-t border-border shadow-elevated"
    >
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Song Info */}
        <div className="flex items-center gap-3 min-w-0 w-56 flex-shrink-0">
          <img
            src={currentSong.thumbnailUrl}
            alt={currentSong.title}
            className="w-11 h-11 rounded-md object-cover flex-shrink-0"
          />
          <div className="min-w-0">
            <Link
              to="/song/$id"
              params={{ id: currentSong.id.toString() }}
              className="block font-display text-sm font-semibold text-foreground truncate hover:text-primary transition-colors"
            >
              {currentSong.title}
            </Link>
            <p className="text-muted-foreground text-xs truncate">
              {currentSong.artist}
            </p>
          </div>
        </div>

        {/* Controls + Progress */}
        <div className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
          <div className="flex items-center gap-2">
            <Button
              data-ocid="player.prev_button"
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-foreground"
              onClick={playPrev}
              aria-label="Previous track"
            >
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button
              data-ocid="player.toggle_button"
              size="icon"
              className="w-9 h-9 rounded-full bg-primary hover:bg-primary/90 shadow-elevated"
              onClick={isPlaying ? pause : resume}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-primary-foreground text-primary-foreground" />
              ) : (
                <Play className="w-4 h-4 fill-primary-foreground text-primary-foreground" />
              )}
            </Button>
            <Button
              data-ocid="player.next_button"
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-muted-foreground hover:text-foreground"
              onClick={playNext}
              aria-label="Next track"
            >
              <SkipForward className="w-4 h-4" />
            </Button>
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-2 w-full max-w-lg">
            <span className="text-muted-foreground text-xs tabular-nums w-8 text-right flex-shrink-0">
              {formatTime(currentTime)}
            </span>
            <Slider
              data-ocid="player.progress_slider"
              value={[progress * 100]}
              min={0}
              max={100}
              step={0.1}
              className="flex-1 cursor-pointer"
              onValueChange={([val]) => seek((val ?? 0) / 100)}
              aria-label="Song progress"
            />
            <span className="text-muted-foreground text-xs tabular-nums w-8 flex-shrink-0">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume */}
        <div className="hidden md:flex items-center gap-2 w-36 flex-shrink-0 justify-end">
          <Volume2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <Slider
            data-ocid="player.volume_slider"
            value={[volume * 100]}
            min={0}
            max={100}
            step={1}
            className="w-24 cursor-pointer"
            onValueChange={([val]) => setVolume((val ?? 0) / 100)}
            aria-label="Volume"
          />
        </div>
      </div>
    </div>
  );
}
