import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, Play } from "lucide-react";
import { usePlayer } from "../hooks/use-player";
import type { Song } from "../types";

interface SongCardProps {
  song: Song;
  index?: number;
  queue?: Song[];
}

export function SongCard({ song, index, queue }: SongCardProps) {
  const { togglePlay, currentSong, isPlaying } = usePlayer();
  const isCurrentlyPlaying = currentSong?.id === song.id && isPlaying;
  const ocid =
    index !== undefined ? `song-card.item.${index}` : "song-card.item";
  const songIdStr = song.id.toString();

  return (
    <div
      data-ocid={ocid}
      className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 transition-smooth hover:shadow-elevated"
    >
      {/* Thumbnail */}
      <Link
        to="/song/$id"
        params={{ id: songIdStr }}
        className="block relative aspect-square overflow-hidden"
      >
        <img
          src={song.thumbnailUrl}
          alt={`${song.title} by ${song.artist}`}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
          <Button
            data-ocid={`song-card.play_button.${index ?? 0}`}
            size="icon"
            className="w-12 h-12 rounded-full bg-primary shadow-elevated animate-slide-up"
            onClick={(e) => {
              e.preventDefault();
              togglePlay(song, queue);
            }}
            aria-label={isCurrentlyPlaying ? "Pause" : "Play"}
          >
            {isCurrentlyPlaying ? (
              <span className="flex gap-0.5">
                <span className="w-0.5 h-4 bg-primary-foreground animate-pulse-play rounded-full" />
                <span className="w-0.5 h-4 bg-primary-foreground animate-pulse-play rounded-full [animation-delay:0.2s]" />
                <span className="w-0.5 h-4 bg-primary-foreground animate-pulse-play rounded-full [animation-delay:0.4s]" />
              </span>
            ) : (
              <Play className="w-5 h-5 fill-current" />
            )}
          </Button>
        </div>
        {/* Currently playing indicator */}
        {isCurrentlyPlaying && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-primary text-primary-foreground text-xs px-2 py-0.5">
              Playing
            </Badge>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-3">
        <Link to="/song/$id" params={{ id: songIdStr }} className="block">
          <h3 className="font-display font-semibold text-foreground truncate text-sm hover:text-primary transition-colors">
            {song.title}
          </h3>
          <p className="text-muted-foreground text-xs truncate mt-0.5">
            {song.artist}
          </p>
        </Link>

        <div className="flex items-center justify-between mt-2">
          <span className="text-muted-foreground text-xs truncate min-w-0">
            by{" "}
            <Link
              to="/profile/$principal"
              params={{ principal: song.uploader?.toText?.() ?? "" }}
              className="hover:text-primary transition-colors"
            >
              {song.uploaderName}
            </Link>
          </span>
          <div className="flex items-center gap-1 text-muted-foreground text-xs flex-shrink-0">
            <Heart className="w-3 h-3" />
            <span>{song.likeCount.toString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
