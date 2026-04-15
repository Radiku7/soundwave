import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  Heart,
  MessageCircle,
  Music,
  Shield,
  Trash2,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Song } from "../backend.d.ts";
import { useAuth } from "../hooks/use-auth";
import { useBackend } from "../hooks/use-backend";

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function SongRowSkeleton({ id }: { id: string }) {
  return (
    <div
      key={id}
      className="flex items-center gap-4 px-6 py-4 border-b border-border"
    >
      <Skeleton className="w-10 h-10 rounded-md shrink-0" />
      <div className="flex-1 min-w-0 space-y-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3 w-32" />
      </div>
      <Skeleton className="h-4 w-24 hidden md:block" />
      <Skeleton className="h-4 w-16 hidden lg:block" />
      <Skeleton className="h-4 w-16 hidden lg:block" />
      <Skeleton className="h-8 w-20 shrink-0" />
    </div>
  );
}

const SKELETON_IDS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

export default function Admin() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { actor, isFetching } = useBackend();
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<Song | null>(null);

  const { data: isAdminUser, isLoading: adminCheckLoading } = useQuery({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });

  useEffect(() => {
    if (authLoading || adminCheckLoading || isFetching) return;
    if (!isAuthenticated) {
      void navigate({ to: "/login" });
      return;
    }
    if (isAdminUser === false) {
      void navigate({ to: "/" });
      toast.error("Access denied. Admin privileges required.");
    }
  }, [
    isAuthenticated,
    isAdminUser,
    authLoading,
    adminCheckLoading,
    isFetching,
    navigate,
  ]);

  const {
    data: songs,
    isLoading: songsLoading,
    isError,
  } = useQuery<Song[]>({
    queryKey: ["admin-all-songs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListAllSongs();
    },
    enabled: !!actor && !isFetching && isAdminUser === true,
  });

  const deleteMutation = useMutation({
    mutationFn: async (songId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const success = await actor.adminDeleteSong(songId);
      if (!success) throw new Error("Delete returned false");
      return songId;
    },
    onSuccess: (songId) => {
      queryClient.setQueryData<Song[]>(["admin-all-songs"], (prev) =>
        prev ? prev.filter((s) => s.id !== songId) : [],
      );
      toast.success("Song deleted successfully");
      setDeleteTarget(null);
    },
    onError: () => {
      toast.error("Failed to delete song. Please try again.");
      setDeleteTarget(null);
    },
  });

  const isPageLoading =
    authLoading || isFetching || (isAuthenticated && adminCheckLoading);

  if (isPageLoading) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-10"
        data-ocid="admin.loading_state"
      >
        <div className="flex items-center gap-3 mb-8">
          <Skeleton className="w-9 h-9 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-3 w-48" />
          </div>
        </div>
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          {SKELETON_IDS.map((id) => (
            <SongRowSkeleton key={id} id={id} />
          ))}
        </div>
      </div>
    );
  }

  if (!isAuthenticated || isAdminUser === false) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10" data-ocid="admin.page">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-destructive/10">
            <Shield className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Admin Panel
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage all platform songs
            </p>
          </div>
        </div>
        <Badge
          variant="destructive"
          className="text-xs font-mono tracking-wider uppercase"
        >
          Admin Access
        </Badge>
      </div>

      {songs && songs.length > 0 && (
        <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
          <Music className="w-4 h-4" />
          <span>
            <span className="text-foreground font-medium">{songs.length}</span>{" "}
            total songs on platform
          </span>
        </div>
      )}

      {isError && (
        <div
          className="rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center"
          data-ocid="admin.error_state"
        >
          <p className="text-destructive font-medium">
            Failed to load songs. Please refresh the page and try again.
          </p>
        </div>
      )}

      {songsLoading && !isError && (
        <div
          className="rounded-xl border border-border overflow-hidden bg-card"
          data-ocid="admin.songs.loading_state"
        >
          {SKELETON_IDS.map((id) => (
            <SongRowSkeleton key={id} id={id} />
          ))}
        </div>
      )}

      {!songsLoading && !isError && songs && songs.length === 0 && (
        <div
          className="rounded-xl border border-border bg-card p-16 text-center"
          data-ocid="admin.empty_state"
        >
          <Music className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-1">
            No songs uploaded yet
          </h3>
          <p className="text-sm text-muted-foreground">
            Songs uploaded by users will appear here.
          </p>
        </div>
      )}

      {!songsLoading && !isError && songs && songs.length > 0 && (
        <div
          className="rounded-xl border border-border overflow-hidden bg-card"
          data-ocid="admin.songs.list"
        >
          <div className="hidden md:grid md:grid-cols-[1fr_160px_72px_72px_100px] items-center px-6 py-3 bg-muted/40 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider">
            <span>Song</span>
            <span>Uploader</span>
            <span className="text-right">Likes</span>
            <span className="text-right hidden lg:block">Comments</span>
            <span className="text-right">Actions</span>
          </div>

          {songs.map((song, idx) => (
            <div
              key={song.id.toString()}
              className="flex md:grid md:grid-cols-[1fr_160px_72px_72px_100px] items-center gap-4 px-6 py-4 border-b border-border last:border-b-0 hover:bg-muted/20 transition-colors duration-150"
              data-ocid={`admin.songs.item.${idx + 1}`}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-md bg-muted shrink-0 overflow-hidden">
                  <img
                    src={song.thumbnailBlob.getDirectURL()}
                    alt={song.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-foreground text-sm truncate">
                    {song.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {song.artist} &middot; {formatDate(song.uploadedAt)}
                  </p>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-1.5 min-w-0">
                <User className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                <span className="text-xs text-muted-foreground font-mono truncate">
                  {song.uploader.toText().slice(0, 12)}&hellip;
                </span>
              </div>

              <div className="hidden md:flex items-center justify-end gap-1.5">
                <Heart className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-sm text-foreground tabular-nums">
                  {Number(song.likeCount).toLocaleString()}
                </span>
              </div>

              <div className="hidden lg:flex items-center justify-end gap-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-sm text-foreground tabular-nums">
                  {Number(song.commentCount).toLocaleString()}
                </span>
              </div>

              <div className="flex justify-end shrink-0 ml-auto md:ml-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5"
                  onClick={() => setDeleteTarget(song)}
                  data-ocid={`admin.songs.delete_button.${idx + 1}`}
                  aria-label={`Delete ${song.title}`}
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Delete</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open && !deleteMutation.isPending) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="admin.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Song</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to permanently delete{" "}
              <span className="font-semibold text-foreground">
                &quot;{deleteTarget?.title}&quot;
              </span>{" "}
              by {deleteTarget?.artist}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="admin.delete.cancel_button"
              disabled={deleteMutation.isPending}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="admin.delete.confirm_button"
              disabled={deleteMutation.isPending}
              onClick={() => {
                if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
              }}
            >
              {deleteMutation.isPending ? "Deleting\u2026" : "Delete Song"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
