import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Music2, Search, TrendingUp, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Song as BackendSong } from "../backend";
import { SongCard } from "../components/SongCard";
import { useBackend } from "../hooks/use-backend";
import type { Song } from "../types";
import { SAMPLE_SONGS } from "../types";

function mapBackendSong(s: BackendSong): Song {
  return {
    id: s.id,
    title: s.title,
    artist: s.artist,
    uploader: s.uploader,
    uploaderName: s.artist,
    audioUrl: s.audioBlob.getDirectURL(),
    thumbnailUrl: s.thumbnailBlob.getDirectURL(),
    likeCount: s.likeCount,
    commentCount: s.commentCount,
    createdAt: s.uploadedAt,
  };
}

function SongCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <Skeleton className="aspect-square w-full" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex justify-between mt-2">
          <Skeleton className="h-3 w-2/5" />
          <Skeleton className="h-3 w-1/5" />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();

  const searchParams = useSearch({ strict: false }) as Record<string, string>;
  const urlQuery = (searchParams?.q as string) ?? "";

  const [inputValue, setInputValue] = useState(urlQuery);
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep input in sync with URL
  useEffect(() => {
    setInputValue(urlQuery);
  }, [urlQuery]);

  // Fetch songs whenever actor is ready or URL query changes
  useEffect(() => {
    if (isFetching) return;
    let cancelled = false;

    async function fetchSongs() {
      setLoading(true);
      setError(null);
      try {
        if (!actor) {
          setSongs(SAMPLE_SONGS);
          return;
        }
        let fetched: Song[];
        if (urlQuery.trim()) {
          const results = await actor.searchSongs(urlQuery.trim());
          fetched = results.map(mapBackendSong);
        } else {
          const page = await actor.listSongs(0n, 50n);
          fetched = page.songs.map(mapBackendSong);
        }
        if (!cancelled) {
          setSongs(fetched.length === 0 ? SAMPLE_SONGS : fetched);
        }
      } catch {
        if (!cancelled) {
          setError("Could not load songs. Please try again.");
          setSongs(SAMPLE_SONGS);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchSongs();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, urlQuery]);

  const handleSearchChange = useCallback(
    (value: string) => {
      setInputValue(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        navigate({
          to: "/",
          search: value.trim() ? { q: value.trim() } : {},
          replace: true,
        });
      }, 350);
    },
    [navigate],
  );

  const clearSearch = useCallback(() => {
    setInputValue("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    navigate({ to: "/", search: {}, replace: true });
  }, [navigate]);

  // Instant client-side filter while debounce is pending
  const displaySongs = useMemo(() => {
    if (!inputValue.trim()) return songs;
    const q = inputValue.toLowerCase();
    return songs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.uploaderName.toLowerCase().includes(q),
    );
  }, [songs, inputValue]);

  const isSearching = urlQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-background" data-ocid="home.page">
      {/* Hero Banner */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              Discover
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2 leading-tight">
            Fresh <span className="waveform-accent">Music</span> Every Day
          </h1>
          <p className="text-muted-foreground text-base mb-6 max-w-lg">
            Explore the latest uploads from artists around the world. Stream,
            like, and share what moves you.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl" data-ocid="home.search_input">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              value={inputValue}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by title, artist, or uploader..."
              className="pl-10 pr-10 h-11 bg-background border-border focus:border-primary transition-colors text-sm"
              aria-label="Search songs"
            />
            {inputValue && (
              <button
                type="button"
                data-ocid="home.search_clear_button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Songs Section */}
      <div className="max-w-6xl mx-auto px-4 py-8" data-ocid="home.section">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Music2 className="w-5 h-5 text-primary" />
            <h2 className="font-display text-lg font-semibold text-foreground">
              {isSearching ? `Results for "${urlQuery}"` : "Latest Tracks"}
            </h2>
          </div>
          {!loading && !error && (
            <span className="text-muted-foreground text-sm">
              {displaySongs.length}{" "}
              {displaySongs.length === 1 ? "track" : "tracks"}
            </span>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div
            data-ocid="home.loading_state"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {(
              [
                "s1",
                "s2",
                "s3",
                "s4",
                "s5",
                "s6",
                "s7",
                "s8",
                "s9",
                "s10",
              ] as const
            ).map((k) => (
              <SongCardSkeleton key={k} />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div
            data-ocid="home.error_state"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <X className="w-7 h-7 text-destructive" />
            </div>
            <p className="text-foreground font-semibold mb-1">
              Something went wrong
            </p>
            <p className="text-muted-foreground text-sm">{error}</p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && displaySongs.length === 0 && (
          <div
            data-ocid="home.empty_state"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Music2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-semibold text-lg mb-1">
              {isSearching ? "No tracks found" : "No music yet"}
            </p>
            <p className="text-muted-foreground text-sm max-w-xs">
              {isSearching
                ? `No results match "${inputValue}". Try a different search.`
                : "Be the first to upload a track and share your music with the world."}
            </p>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && displaySongs.length > 0 && (
          <div
            data-ocid="home.list"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {displaySongs.map((song, idx) => (
              <SongCard
                key={song.id.toString()}
                song={song}
                index={idx + 1}
                queue={displaySongs}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
