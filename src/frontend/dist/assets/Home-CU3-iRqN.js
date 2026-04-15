import { c as createLucideIcon, u as useBackend, a as useNavigate, b as useSearch, r as reactExports, j as jsxRuntimeExports, S as Search, I as Input } from "./index-nFGMOVvt.js";
import { S as Skeleton } from "./badge-ChL2omWa.js";
import { S as SongCard } from "./SongCard-CdTD8Bt9.js";
import { S as SAMPLE_SONGS } from "./index-B_2isZQy.js";
import { X } from "./x-D_O7FMuE.js";
import { M as Music2 } from "./music-2-BYILghkf.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
function mapBackendSong(s) {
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
    createdAt: s.uploadedAt
  };
}
function SongCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/5" })
      ] })
    ] })
  ] });
}
function Home() {
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false });
  const urlQuery = (searchParams == null ? void 0 : searchParams.q) ?? "";
  const [inputValue, setInputValue] = reactExports.useState(urlQuery);
  const [songs, setSongs] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const debounceRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setInputValue(urlQuery);
  }, [urlQuery]);
  reactExports.useEffect(() => {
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
        let fetched;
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
  const handleSearchChange = reactExports.useCallback(
    (value) => {
      setInputValue(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        navigate({
          to: "/",
          search: value.trim() ? { q: value.trim() } : {},
          replace: true
        });
      }, 350);
    },
    [navigate]
  );
  const clearSearch = reactExports.useCallback(() => {
    setInputValue("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    navigate({ to: "/", search: {}, replace: true });
  }, [navigate]);
  const displaySongs = reactExports.useMemo(() => {
    if (!inputValue.trim()) return songs;
    const q = inputValue.toLowerCase();
    return songs.filter(
      (s) => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q) || s.uploaderName.toLowerCase().includes(q)
    );
  }, [songs, inputValue]);
  const isSearching = urlQuery.trim().length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-10 sm:py-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-sm font-semibold tracking-wider uppercase", children: "Discover" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mb-2 leading-tight", children: [
        "Fresh ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "waveform-accent", children: "Music" }),
        " Every Day"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base mb-6 max-w-lg", children: "Explore the latest uploads from artists around the world. Stream, like, and share what moves you." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-xl", "data-ocid": "home.search_input", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: inputValue,
            onChange: (e) => handleSearchChange(e.target.value),
            placeholder: "Search by title, artist, or uploader...",
            className: "pl-10 pr-10 h-11 bg-background border-border focus:border-primary transition-colors text-sm",
            "aria-label": "Search songs"
          }
        ),
        inputValue && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "home.search_clear_button",
            onClick: clearSearch,
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": "Clear search",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", "data-ocid": "home.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: isSearching ? `Results for "${urlQuery}"` : "Latest Tracks" })
        ] }),
        !loading && !error && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-sm", children: [
          displaySongs.length,
          " ",
          displaySongs.length === 1 ? "track" : "tracks"
        ] })
      ] }),
      loading && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "home.loading_state",
          className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4",
          children: [
            "s1",
            "s2",
            "s3",
            "s4",
            "s5",
            "s6",
            "s7",
            "s8",
            "s9",
            "s10"
          ].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SongCardSkeleton, {}, k))
        }
      ),
      !loading && error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "home.error_state",
          className: "flex flex-col items-center justify-center py-20 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-7 h-7 text-destructive" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold mb-1", children: "Something went wrong" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: error })
          ]
        }
      ),
      !loading && !error && displaySongs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "home.empty_state",
          className: "flex flex-col items-center justify-center py-20 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-8 h-8 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-lg mb-1", children: isSearching ? "No tracks found" : "No music yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: isSearching ? `No results match "${inputValue}". Try a different search.` : "Be the first to upload a track and share your music with the world." })
          ]
        }
      ),
      !loading && !error && displaySongs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "home.list",
          className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4",
          children: displaySongs.map((song, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            SongCard,
            {
              song,
              index: idx + 1,
              queue: displaySongs
            },
            song.id.toString()
          ))
        }
      )
    ] })
  ] });
}
export {
  Home as default
};
