import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SongCard } from "../components/SongCard";
import { useAuth } from "../hooks/use-auth";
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

function ProfileSkeleton() {
  return (
    <div className="space-y-8" data-ocid="profile.loading_state">
      <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 p-6 bg-card rounded-xl border border-border">
        <Skeleton className="w-28 h-28 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-3 text-center sm:text-left">
          <Skeleton className="h-8 w-48 mx-auto sm:mx-0" />
          <Skeleton className="h-4 w-64 mx-auto sm:mx-0" />
          <div className="flex gap-4 justify-center sm:justify-start">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-24" />
          </div>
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

export default function Profile() {
  const { isAuthenticated, isLoading: authLoading, principal } = useAuth();
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<BackendUserProfile | null>(null);
  const [stats, setStats] = useState<BackendUserStats | null>(null);
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (!actor || isFetching || !isAuthenticated || !principal) return;
    setIsLoading(true);

    const principalObj = { toText: () => principal } as Parameters<
      typeof actor.getUserStats
    >[0];

    Promise.all([
      actor.getCallerUserProfile(),
      actor.getUserStats(principalObj),
      actor.getSongsByUploader(principalObj),
    ])
      .then(([profileResult, statsResult, songsResult]) => {
        if (profileResult) {
          setProfile(profileResult as BackendUserProfile);
          setEditName((profileResult as BackendUserProfile).name || "");
        }
        if (statsResult) setStats(statsResult as unknown as BackendUserStats);
        if (songsResult) {
          setSongs(
            (
              songsResult as unknown as Parameters<typeof songFromBackend>[0][]
            ).map(songFromBackend),
          );
        }
      })
      .catch(() => toast.error("Failed to load profile"))
      .finally(() => setIsLoading(false));
  }, [actor, isFetching, isAuthenticated, principal]);

  const handleSave = async () => {
    if (!actor) return;
    setIsSaving(true);
    try {
      await actor.saveCallerUserProfile({
        name: editName.trim() || (profile?.name ?? ""),
      });
      setProfile({ name: editName.trim() || (profile?.name ?? "") });
      setIsEditing(false);
      toast.success("Profile updated!");
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading || (isAuthenticated && isLoading)) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <ProfileSkeleton />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const displayName = profile?.name || "Anonymous";
  const initials = displayName.slice(0, 2).toUpperCase();
  const truncatedPrincipal = principal
    ? `${principal.slice(0, 8)}...${principal.slice(-4)}`
    : "";

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Hero section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden bg-card border border-border rounded-xl p-6 sm:p-8"
        data-ocid="profile.card"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-6">
          <Avatar className="w-24 h-24 sm:w-32 sm:h-32 ring-4 ring-primary/30 shadow-elevated flex-shrink-0">
            <AvatarFallback className="bg-primary/20 text-primary font-display text-3xl font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 text-center sm:text-left">
            {isEditing ? (
              <div className="space-y-3 max-w-sm mx-auto sm:mx-0">
                <div>
                  <Label
                    htmlFor="display-name"
                    className="text-muted-foreground text-xs mb-1 block"
                  >
                    Display Name
                  </Label>
                  <Input
                    id="display-name"
                    data-ocid="profile.display_name.input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Your display name"
                    maxLength={50}
                    className="bg-background border-input"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    data-ocid="profile.save_button"
                    onClick={handleSave}
                    disabled={isSaving}
                    size="sm"
                    className="font-medium"
                  >
                    {isSaving ? "Saving…" : "Save changes"}
                  </Button>
                  <Button
                    data-ocid="profile.cancel_button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditName(profile?.name || "");
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  {displayName}
                </h1>
                <p className="text-muted-foreground/60 text-xs mt-2 font-mono">
                  {truncatedPrincipal}
                </p>
                <Button
                  data-ocid="profile.edit_button"
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => setIsEditing(true)}
                >
                  Edit profile
                </Button>
              </>
            )}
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
          data-ocid="profile.stats.section"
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

      {/* Songs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-foreground">
            Your Uploads
          </h2>
          {songs.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {songs.length} {songs.length === 1 ? "song" : "songs"}
            </Badge>
          )}
        </div>

        {songs.length === 0 ? (
          <div
            data-ocid="profile.songs.empty_state"
            className="flex flex-col items-center justify-center py-16 gap-4 bg-card border border-dashed border-border rounded-xl"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <span className="text-3xl">🎵</span>
            </div>
            <div className="text-center">
              <p className="font-display font-semibold text-foreground">
                No songs yet
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Upload your first track and share it with the world.
              </p>
            </div>
            <Button
              data-ocid="profile.upload_button"
              onClick={() => navigate({ to: "/upload" })}
              className="mt-1"
            >
              Upload a song
            </Button>
          </div>
        ) : (
          <div
            data-ocid="profile.songs.list"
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
