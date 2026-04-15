import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Music2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SongCard } from "../components/SongCard";
import { useBackend } from "../hooks/use-backend";
import type { Song } from "../types";

// Backend types
interface BackendUserProfile {
  name: string;
}
interface BackendUserStats {
  uploadedSongCount: bigint;
  totalLikesReceived: bigint;
}

function songFromBackend(s: {
  id: bigint;
  title: string;
  artist: string;
  uploader: { toText: () => string };
  likeCount: bigint;
  commentCount: bigint;
  uploadedAt: bigint;
  audioBlob: { getDirectURL: () => string };
  thumbnailBlob: { getDirectURL: () => string };
}): Song {
  return {
    id: s.id,
    title: s.title,
    artist: s.artist,
    uploader: s.uploader as Song["uploader"],
    uploaderName: s.artist,
    audioUrl: s.audioBlob.getDirectURL(),
    thumbnailUrl: s.thumbnailBlob.getDirectURL(),
    likeCount: s.likeCount,
    commentCount: s.commentCount,
    createdAt: s.uploadedAt,
  };
}

function ProfileViewSkeleton() {
  return (
    <div className="space-y-8" data-ocid="profile-view.loading_state">
      <Skeleton className="h-5 w-24 mb-2" />
      <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 p-6 bg-card rounded-xl border border-border">
        <Skeleton className="w-28 h-28 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {["s1", "s2", "s3"].map((k) => (
          <Skeleton key={k} className="h-24 rounded-lg" />
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {["g1", "g2", "g3", "g4"].map((k) => (
          <Skeleton key={k} className="aspect-square rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export default function ProfileView() {
  const { principal } = useParams({ from: "/profile/$principal" });
  const { actor, isFetching } = useBackend();

  const [profile, setProfile] = useState<BackendUserProfile | null>(null);
  const [stats, setStats] = useState<BackendUserStats | null>(null);
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!actor || isFetching || !principal) return;
    setIsLoading(true);
    setNotFound(false);

    const principalObj = { toText: () => principal } as Parameters<
      typeof actor.getUserStats
    >[0];

    Promise.all([
      actor.getUserProfile(principalObj),
      actor.getUserStats(principalObj),
      actor.getSongsByUploader(principalObj),
    ])
      .then(([profileResult, statsResult, songsResult]) => {
        if (!profileResult) {
          setNotFound(true);
          return;
        }
        setProfile(profileResult as BackendUserProfile);
        if (statsResult) setStats(statsResult as unknown as BackendUserStats);
        if (songsResult) {
          setSongs(
            (
              songsResult as unknown as Parameters<typeof songFromBackend>[0][]
            ).map(songFromBackend),
          );
        }
      })
      .catch(() => {
        toast.error("Failed to load profile");
        setNotFound(true);
      })
      .finally(() => setIsLoading(false));
  }, [actor, isFetching, principal]);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <ProfileViewSkeleton />
      </div>
    );
  }

  if (notFound) {
    return (
      <div
        data-ocid="profile-view.error_state"
        className="max-w-5xl mx-auto px-4 py-16 flex flex-col items-center gap-6 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
          <span className="text-4xl">👤</span>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            User not found
          </h2>
          <p className="text-muted-foreground text-sm mt-2 max-w-sm">
            This profile doesn't exist or has been removed.
          </p>
        </div>
        <Button data-ocid="profile-view.back_button" asChild variant="outline">
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>
    );
  }

  const displayName = profile?.name || "Unknown Artist";
  const initials = displayName.slice(0, 2).toUpperCase();
  const shortPrincipal = `${principal.slice(0, 8)}...${principal.slice(-4)}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Back navigation */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          data-ocid="profile-view.back_button"
          variant="ghost"
          size="sm"
          asChild
          className="text-muted-foreground hover:text-foreground -ml-2"
        >
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Link>
        </Button>
      </motion.div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden bg-card border border-border rounded-xl p-6 sm:p-8"
        data-ocid="profile-view.card"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-6">
          <Avatar className="w-24 h-24 sm:w-32 sm:h-32 ring-4 ring-accent/30 shadow-elevated flex-shrink-0">
            <AvatarImage src={undefined} alt={displayName} />
            <AvatarFallback className="bg-accent/20 text-accent font-display text-3xl font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 text-center sm:text-left">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              {displayName}
            </h1>
            <p className="text-muted-foreground/50 text-xs mt-2 font-mono">
              {shortPrincipal}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      {stats && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-3"
          data-ocid="profile-view.stats.section"
        >
          {[
            {
              label: "Songs Uploaded",
              value: stats.uploadedSongCount.toString(),
            },
            {
              label: "Total Likes",
              value: stats.totalLikesReceived.toString(),
            },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="bg-card border border-border rounded-lg p-4 text-center"
            >
              <p className="font-display text-2xl font-bold text-primary">
                {value}
              </p>
              <p className="text-muted-foreground text-xs mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      )}

      {/* Songs grid */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
            <Music2 className="w-4 h-4 text-primary" />
            Uploaded Tracks
          </h2>
          {songs.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {songs.length} {songs.length === 1 ? "track" : "tracks"}
            </Badge>
          )}
        </div>

        {songs.length === 0 ? (
          <div
            data-ocid="profile-view.songs.empty_state"
            className="flex flex-col items-center justify-center py-16 gap-3 bg-card border border-dashed border-border rounded-xl"
          >
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
              <Music2 className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="font-semibold text-foreground">No tracks yet</p>
            <p className="text-muted-foreground text-sm text-center max-w-xs">
              {displayName} hasn't uploaded any songs yet. Check back later!
            </p>
          </div>
        ) : (
          <div
            data-ocid="profile-view.songs.list"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {songs.map((song, i) => (
              <SongCard
                key={song.id.toString()}
                song={song}
                index={i + 1}
                queue={songs}
              />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
