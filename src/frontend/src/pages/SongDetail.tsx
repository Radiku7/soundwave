import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowLeft,
  Heart,
  Loader2,
  MessageCircle,
  Pause,
  Play,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Song as BackendSong } from "../backend";
import { ErrorDisplay } from "../components/ErrorDisplay";
import { useAuth } from "../hooks/use-auth";
import { useBackend } from "../hooks/use-backend";
import { usePlayer } from "../hooks/use-player";
import { type Comment, SAMPLE_SONGS, type Song } from "../types";

// Map a backend Song (ExternalBlob fields) to the frontend Song shape
function mapBackendSong(s: BackendSong): Song {
  return {
    id: s.id,
    title: s.title,
    artist: s.artist,
    uploader: s.uploader,
    uploaderName: s.uploader.toText(),
    audioUrl: s.audioBlob.getDirectURL(),
    thumbnailUrl: s.thumbnailBlob.getDirectURL(),
    likeCount: s.likeCount,
    commentCount: s.commentCount,
    createdAt: s.uploadedAt,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatTime(secs: number): string {
  if (!Number.isFinite(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatDate(nanoseconds: bigint): string {
  try {
    const ms = Number(nanoseconds / 1_000_000n);
    return formatDistanceToNow(new Date(ms), { addSuffix: true });
  } catch {
    return "recently";
  }
}

// ─── Sample comments seed ─────────────────────────────────────────────────────

const SEED_COMMENTS: Comment[] = [
  {
    id: 1n,
    songId: 1n,
    author: { toText: () => "aaaaa-aa" } as unknown as Comment["author"],
    authorName: "Aurora Vega",
    text: "The drop at 1:20 is absolutely insane. Been looping this all week 🔥",
    createdAt: BigInt(Date.now() - 1000 * 60 * 30) * 1_000_000n,
  },
  {
    id: 2n,
    songId: 1n,
    author: { toText: () => "bbbbb-bb" } as unknown as Comment["author"],
    authorName: "The Drift",
    text: "Love the synth layering here. Reminds me of classic 80s vibes but very modern production.",
    createdAt: BigInt(Date.now() - 1000 * 60 * 90) * 1_000_000n,
  },
  {
    id: 3n,
    songId: 1n,
    author: { toText: () => "ccccc-cc" } as unknown as Comment["author"],
    authorName: "Mara Chen",
    text: "This deserves way more plays. The mixing is phenomenal.",
    createdAt: BigInt(Date.now() - 1000 * 3600 * 5) * 1_000_000n,
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SongDetailSkeleton() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8 animate-pulse">
      <Skeleton className="h-4 w-32 mb-8" />
      <div className="grid md:grid-cols-[280px_1fr] gap-8">
        <div className="space-y-4">
          <Skeleton className="aspect-square rounded-xl w-full" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-1/3" />
          <div className="mt-6 space-y-3">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────

interface ProgressBarProps {
  progress: number;
  currentTime: number;
  duration: number;
  onSeek: (progress: number) => void;
  isActive: boolean;
}

function ProgressBar({
  progress,
  currentTime,
  duration,
  onSeek,
  isActive,
}: ProgressBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    onSeek(ratio);
  }

  return (
    <div className="space-y-1 w-full">
      <div
        ref={trackRef}
        data-ocid="song-detail.progress_bar"
        role="slider"
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        tabIndex={0}
        className="relative h-2 rounded-full bg-muted cursor-pointer group"
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onSeek(Math.min(1, progress + 0.02));
          if (e.key === "ArrowLeft") onSeek(Math.max(0, progress - 0.02));
        }}
      >
        <div
          className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-75 ${
            isActive ? "bg-primary" : "bg-muted-foreground"
          }`}
          style={{ width: `${progress * 100}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity shadow-elevated"
          style={{ left: `calc(${progress * 100}% - 6px)` }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}

// ─── Volume slider ────────────────────────────────────────────────────────────

interface VolumeSliderProps {
  volume: number;
  onVolumeChange: (v: number) => void;
}

function VolumeSlider({ volume, onVolumeChange }: VolumeSliderProps) {
  const [muted, setMuted] = useState(false);
  const prevVol = useRef(volume);

  function handleToggleMute() {
    if (muted) {
      onVolumeChange(prevVol.current || 0.8);
      setMuted(false);
    } else {
      prevVol.current = volume;
      onVolumeChange(0);
      setMuted(true);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        data-ocid="song-detail.mute_toggle"
        type="button"
        onClick={handleToggleMute}
        className="text-muted-foreground hover:text-foreground transition-colors"
        aria-label={muted ? "Unmute" : "Mute"}
      >
        {muted || volume === 0 ? (
          <VolumeX className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
      </button>
      <input
        data-ocid="song-detail.volume_slider"
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={muted ? 0 : volume}
        onChange={(e) => {
          const v = Number(e.target.value);
          onVolumeChange(v);
          if (v > 0) setMuted(false);
        }}
        aria-label="Volume"
        className="w-24 accent-primary cursor-pointer"
      />
    </div>
  );
}

// ─── Comment card ─────────────────────────────────────────────────────────────

interface CommentCardProps {
  comment: Comment;
  currentPrincipal: string | null;
  isAdmin?: boolean;
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
  index: number;
}

function CommentCard({
  comment,
  currentPrincipal,
  isAdmin,
  onDelete,
  isDeleting,
  index,
}: CommentCardProps) {
  const canDelete =
    isAdmin ||
    (currentPrincipal && comment.author.toText() === currentPrincipal);

  return (
    <div
      data-ocid={`song-detail.comment.item.${index}`}
      className="flex gap-3 p-4 rounded-xl bg-card border border-border group transition-smooth hover:border-primary/20"
    >
      <Avatar className="w-8 h-8 shrink-0 mt-0.5">
        <AvatarImage src={undefined} />
        <AvatarFallback className="bg-primary/20 text-primary text-xs font-semibold">
          {comment.authorName.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to="/profile/$principal"
              params={{ principal: comment.author.toText() }}
              className="font-semibold text-sm text-foreground hover:text-primary transition-colors truncate block"
              data-ocid={`song-detail.comment.author_link.${index}`}
            >
              {comment.authorName}
            </Link>
            <span className="text-xs text-muted-foreground">
              {formatDate(comment.createdAt)}
            </span>
          </div>
          {canDelete && (
            <button
              data-ocid={`song-detail.comment.delete_button.${index}`}
              type="button"
              onClick={() => onDelete(comment.id)}
              disabled={isDeleting}
              className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all shrink-0 p-1 rounded"
              aria-label="Delete comment"
            >
              {isDeleting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>
        <p className="text-sm text-foreground mt-1 leading-relaxed break-words">
          {comment.text}
        </p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

const MAX_COMMENT_CHARS = 500;

export default function SongDetail() {
  const { id } = useParams({ from: "/song/$id" });
  const {
    togglePlay,
    seek,
    setVolume,
    currentSong,
    isPlaying,
    progress,
    currentTime,
    duration,
    volume,
  } = usePlayer();
  const { isAuthenticated, principal, login } = useAuth();
  const { actor, isFetching: actorLoading } = useBackend();

  const [isLoading, setIsLoading] = useState(true);
  const [song, setSong] = useState<Song | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0n);
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);
  const [submitError, setSubmitError] = useState("");

  // Load song: try SAMPLE_SONGS first (IDs 1n-5n), else fetch from backend
  useEffect(() => {
    setIsLoading(true);

    const sampleSong = SAMPLE_SONGS.find((s) => s.id.toString() === id);
    if (sampleSong) {
      setSong(sampleSong);
      setLikeCount(sampleSong.likeCount);
      setComments(SEED_COMMENTS.map((c) => ({ ...c, songId: sampleSong.id })));
      setIsLoading(false);
      return;
    }

    // For songs uploaded to the backend (IDs > 5n)
    if (!actor || actorLoading) return;

    void (async () => {
      try {
        const backendSong = await actor.getSong(BigInt(id));
        if (backendSong) {
          const mapped = mapBackendSong(backendSong);
          setSong(mapped);
          setLikeCount(mapped.likeCount);
          setComments([]);
        } else {
          setSong(null);
        }
      } catch {
        setSong(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [id, actor, actorLoading]);

  if (isLoading) return <SongDetailSkeleton />;

  if (!song) {
    return (
      <div className="max-w-screen-xl mx-auto px-4 py-8">
        <ErrorDisplay
          title="Song not found"
          message="This song may have been removed or the link is invalid."
        />
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary hover:underline text-sm mt-4"
          data-ocid="song-detail.back_home_link"
        >
          <ArrowLeft className="w-4 h-4" />
          Go back home
        </Link>
      </div>
    );
  }

  const isCurrentSong = currentSong?.id === song.id;
  const isCurrentlyPlaying = isCurrentSong && isPlaying;
  const displayProgress = isCurrentSong ? progress : 0;
  const displayTime = isCurrentSong ? currentTime : 0;
  const displayDuration = isCurrentSong ? duration : 0;

  function handleToggleLike() {
    if (!isAuthenticated) {
      login();
      return;
    }
    setLiked((prev) => {
      const next = !prev;
      setLikeCount((c) => (next ? c + 1n : c - 1n));
      return next;
    });
  }

  async function handleAddComment() {
    if (!commentText.trim() || !isAuthenticated) return;
    setIsSubmitting(true);
    setSubmitError("");
    await new Promise((r) => setTimeout(r, 500));
    const newComment: Comment = {
      id: BigInt(Date.now()),
      songId: song!.id,
      author: {
        toText: () => principal ?? "unknown",
      } as unknown as Comment["author"],
      authorName: principal ? `User_${principal.slice(0, 6)}` : "You",
      text: commentText.trim(),
      createdAt: BigInt(Date.now()) * 1_000_000n,
    };
    setComments((prev) => [newComment, ...prev]);
    setCommentText("");
    setIsSubmitting(false);
  }

  async function handleDeleteComment(commentId: bigint) {
    setDeletingId(commentId);
    await new Promise((r) => setTimeout(r, 400));
    setComments((prev) => prev.filter((c) => c.id !== commentId));
    setDeletingId(null);
  }

  const charsLeft = MAX_COMMENT_CHARS - commentText.length;

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8">
      <Link
        to="/"
        data-ocid="song-detail.back_link"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="grid md:grid-cols-[280px_1fr] gap-8 items-start">
        {/* ── Artwork ── */}
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden shadow-elevated">
            <img
              src={song.thumbnailUrl}
              alt={song.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Play / Like */}
          <div className="flex gap-2">
            <Button
              data-ocid="song-detail.play_button"
              className="flex-1 gap-2 font-semibold"
              onClick={() => togglePlay(song, SAMPLE_SONGS)}
            >
              {isCurrentlyPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
              {isCurrentlyPlaying ? "Pause" : "Play"}
            </Button>
            <Button
              data-ocid="song-detail.like_button"
              variant="outline"
              size="icon"
              onClick={handleToggleLike}
              className={
                liked ? "text-primary border-primary bg-primary/10" : ""
              }
              aria-label={liked ? "Unlike" : "Like"}
            >
              <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
            </Button>
          </div>

          {/* In-page playback controls (only when this song is active) */}
          {isCurrentSong && (
            <div className="p-4 rounded-xl bg-card border border-border space-y-3">
              <ProgressBar
                progress={displayProgress}
                currentTime={displayTime}
                duration={displayDuration}
                onSeek={seek}
                isActive
              />
              <VolumeSlider volume={volume} onVolumeChange={setVolume} />
            </div>
          )}
        </div>

        {/* ── Details + Comments ── */}
        <div>
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
            Track
          </Badge>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-1 break-words">
            {song.title}
          </h1>
          <p className="text-muted-foreground text-lg mb-2">{song.artist}</p>

          <p className="text-muted-foreground text-sm mb-1">
            Uploaded by{" "}
            <Link
              to="/profile/$principal"
              params={{ principal: song.uploader?.toText?.() ?? "" }}
              data-ocid="song-detail.uploader_link"
              className="text-primary hover:underline font-medium"
            >
              {song.uploaderName}
            </Link>
          </p>
          <p className="text-muted-foreground text-xs mb-6">
            {formatDate(song.createdAt)}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-1.5">
              <Heart className={`w-4 h-4 ${liked ? "text-primary" : ""}`} />
              <span>{likeCount.toString()} likes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4" />
              <span>{comments.length} comments</span>
            </div>
          </div>

          {/* ── Comments Section ── */}
          <section>
            <h2
              className="font-display font-semibold text-foreground mb-4 flex items-center gap-2"
              data-ocid="song-detail.comments_section"
            >
              <MessageCircle className="w-5 h-5 text-primary" />
              Comments
            </h2>

            {/* Add comment */}
            {isAuthenticated ? (
              <div
                data-ocid="song-detail.add_comment_form"
                className="mb-6 p-4 rounded-xl bg-card border border-border space-y-3"
              >
                <Textarea
                  data-ocid="song-detail.comment_input"
                  placeholder="Share your thoughts on this track…"
                  value={commentText}
                  onChange={(e) => {
                    if (e.target.value.length <= MAX_COMMENT_CHARS) {
                      setCommentText(e.target.value);
                      setSubmitError("");
                    }
                  }}
                  rows={3}
                  className="resize-none bg-background border-input focus-visible:ring-primary"
                  aria-label="Comment text"
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs ${
                      charsLeft < 50
                        ? "text-destructive"
                        : "text-muted-foreground"
                    }`}
                  >
                    {charsLeft} / {MAX_COMMENT_CHARS}
                  </span>
                  <div className="flex items-center gap-2">
                    {submitError && (
                      <span
                        data-ocid="song-detail.comment.error_state"
                        className="text-xs text-destructive"
                      >
                        {submitError}
                      </span>
                    )}
                    <Button
                      data-ocid="song-detail.comment.submit_button"
                      size="sm"
                      onClick={handleAddComment}
                      disabled={
                        !commentText.trim() || isSubmitting || charsLeft < 0
                      }
                      className="gap-2"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : null}
                      Post Comment
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                data-ocid="song-detail.login_prompt"
                className="mb-6 p-4 rounded-xl bg-muted/30 border border-border text-center"
              >
                <p className="text-muted-foreground text-sm mb-3">
                  Sign in to leave a comment or like this track.
                </p>
                <Button
                  data-ocid="song-detail.login_button"
                  size="sm"
                  variant="outline"
                  onClick={login}
                >
                  Sign In
                </Button>
              </div>
            )}

            {/* Comment list */}
            {comments.length === 0 ? (
              <div
                data-ocid="song-detail.comments.empty_state"
                className="text-center py-12 text-muted-foreground"
              >
                <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No comments yet. Be the first!</p>
              </div>
            ) : (
              <div data-ocid="song-detail.comments.list" className="space-y-3">
                {comments.map((comment, i) => (
                  <CommentCard
                    key={comment.id.toString()}
                    comment={comment}
                    currentPrincipal={principal}
                    onDelete={handleDeleteComment}
                    isDeleting={deletingId === comment.id}
                    index={i + 1}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
