import { e as useParams, u as useBackend, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link } from "./index-nFGMOVvt.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-COjkynEk.js";
import { B as Badge, S as Skeleton } from "./badge-ChL2omWa.js";
import { u as ue } from "./index-Vrmy7TTi.js";
import { S as SongCard } from "./SongCard-CdTD8Bt9.js";
import { A as ArrowLeft } from "./arrow-left-FonS-tUl.js";
import { m as motion } from "./proxy-CXi25vDV.js";
import { M as Music2 } from "./music-2-BYILghkf.js";
import "./index-wtcBNe6q.js";
import "./index-BH5h0yL7.js";
function songFromBackend(s) {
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
function ProfileViewSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", "data-ocid": "profile-view.loading_state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 mb-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center sm:items-end gap-6 p-6 bg-card rounded-xl border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-28 h-28 rounded-full flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: ["s1", "s2", "s3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-lg" }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: ["g1", "g2", "g3", "g4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-lg" }, k)) })
  ] });
}
function ProfileView() {
  const { principal } = useParams({ from: "/profile/$principal" });
  const { actor, isFetching } = useBackend();
  const [profile, setProfile] = reactExports.useState(null);
  const [stats, setStats] = reactExports.useState(null);
  const [songs, setSongs] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [notFound, setNotFound] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!actor || isFetching || !principal) return;
    setIsLoading(true);
    setNotFound(false);
    const principalObj = { toText: () => principal };
    Promise.all([
      actor.getUserProfile(principalObj),
      actor.getUserStats(principalObj),
      actor.getSongsByUploader(principalObj)
    ]).then(([profileResult, statsResult, songsResult]) => {
      if (!profileResult) {
        setNotFound(true);
        return;
      }
      setProfile(profileResult);
      if (statsResult) setStats(statsResult);
      if (songsResult) {
        setSongs(
          songsResult.map(songFromBackend)
        );
      }
    }).catch(() => {
      ue.error("Failed to load profile");
      setNotFound(true);
    }).finally(() => setIsLoading(false));
  }, [actor, isFetching, principal]);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileViewSkeleton, {}) });
  }
  if (notFound) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "profile-view.error_state",
        className: "max-w-5xl mx-auto px-4 py-16 flex flex-col items-center gap-6 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "👤" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "User not found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2 max-w-sm", children: "This profile doesn't exist or has been removed." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { "data-ocid": "profile-view.back_button", asChild: true, variant: "outline", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
            "Back to Home"
          ] }) })
        ]
      }
    );
  }
  const displayName = (profile == null ? void 0 : profile.name) || "Unknown Artist";
  const initials = displayName.slice(0, 2).toUpperCase();
  const shortPrincipal = `${principal.slice(0, 8)}...${principal.slice(-4)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -10 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "profile-view.back_button",
            variant: "ghost",
            size: "sm",
            asChild: true,
            className: "text-muted-foreground hover:text-foreground -ml-2",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
              "Back"
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "relative overflow-hidden bg-card border border-border rounded-xl p-6 sm:p-8",
        "data-ocid": "profile-view.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col sm:flex-row items-center sm:items-end gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-24 h-24 sm:w-32 sm:h-32 ring-4 ring-accent/30 shadow-elevated flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: void 0, alt: displayName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-accent/20 text-accent font-display text-3xl font-bold", children: initials })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center sm:text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground", children: displayName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/50 text-xs mt-2 font-mono", children: shortPrincipal })
            ] })
          ] })
        ]
      }
    ),
    stats && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.1 },
        className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
        "data-ocid": "profile-view.stats.section",
        children: [
          {
            label: "Songs Uploaded",
            value: stats.uploadedSongCount.toString()
          },
          {
            label: "Total Likes",
            value: stats.totalLikesReceived.toString()
          }
        ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-lg p-4 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-primary", children: value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: label })
            ]
          },
          label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.2 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-4 h-4 text-primary" }),
              "Uploaded Tracks"
            ] }),
            songs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
              songs.length,
              " ",
              songs.length === 1 ? "track" : "tracks"
            ] })
          ] }),
          songs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "profile-view.songs.empty_state",
              className: "flex flex-col items-center justify-center py-16 gap-3 bg-card border border-dashed border-border rounded-xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, { className: "w-6 h-6 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No tracks yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm text-center max-w-xs", children: [
                  displayName,
                  " hasn't uploaded any songs yet. Check back later!"
                ] })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "profile-view.songs.list",
              className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
              children: songs.map((song, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                SongCard,
                {
                  song,
                  index: i + 1,
                  queue: songs
                },
                song.id.toString()
              ))
            }
          )
        ]
      }
    )
  ] });
}
export {
  ProfileView as default
};
