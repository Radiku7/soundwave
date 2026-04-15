import { g as useAuth, u as useBackend, a as useNavigate, r as reactExports, j as jsxRuntimeExports, I as Input, B as Button } from "./index-nFGMOVvt.js";
import { A as Avatar, b as AvatarFallback } from "./avatar-COjkynEk.js";
import { B as Badge, S as Skeleton } from "./badge-ChL2omWa.js";
import { L as Label } from "./label-BUFjEW1V.js";
import { u as ue } from "./index-Vrmy7TTi.js";
import { S as SongCard } from "./SongCard-CdTD8Bt9.js";
import { m as motion } from "./proxy-CXi25vDV.js";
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
function ProfileSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", "data-ocid": "profile.loading_state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center sm:items-end gap-6 p-6 bg-card rounded-xl border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-28 h-28 rounded-full flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-3 text-center sm:text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 mx-auto sm:mx-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64 mx-auto sm:mx-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 justify-center sm:justify-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-24" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-24" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: ["s1", "s2", "s3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-lg" }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: ["g1", "g2", "g3", "g4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-lg" }, k)) })
  ] });
}
function Profile() {
  const { isAuthenticated, isLoading: authLoading, principal } = useAuth();
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();
  const [profile, setProfile] = reactExports.useState(null);
  const [stats, setStats] = reactExports.useState(null);
  const [songs, setSongs] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const [editName, setEditName] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [authLoading, isAuthenticated, navigate]);
  reactExports.useEffect(() => {
    if (!actor || isFetching || !isAuthenticated || !principal) return;
    setIsLoading(true);
    const principalObj = { toText: () => principal };
    Promise.all([
      actor.getCallerUserProfile(),
      actor.getUserStats(principalObj),
      actor.getSongsByUploader(principalObj)
    ]).then(([profileResult, statsResult, songsResult]) => {
      if (profileResult) {
        setProfile(profileResult);
        setEditName(profileResult.name || "");
      }
      if (statsResult) setStats(statsResult);
      if (songsResult) {
        setSongs(
          songsResult.map(songFromBackend)
        );
      }
    }).catch(() => ue.error("Failed to load profile")).finally(() => setIsLoading(false));
  }, [actor, isFetching, isAuthenticated, principal]);
  const handleSave = async () => {
    if (!actor) return;
    setIsSaving(true);
    try {
      await actor.saveCallerUserProfile({
        name: editName.trim() || ((profile == null ? void 0 : profile.name) ?? "")
      });
      setProfile({ name: editName.trim() || ((profile == null ? void 0 : profile.name) ?? "") });
      setIsEditing(false);
      ue.success("Profile updated!");
    } catch {
      ue.error("Failed to save profile");
    } finally {
      setIsSaving(false);
    }
  };
  if (authLoading || isAuthenticated && isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileSkeleton, {}) });
  }
  if (!isAuthenticated) return null;
  const displayName = (profile == null ? void 0 : profile.name) || "Anonymous";
  const initials = displayName.slice(0, 2).toUpperCase();
  const truncatedPrincipal = principal ? `${principal.slice(0, 8)}...${principal.slice(-4)}` : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "relative overflow-hidden bg-card border border-border rounded-xl p-6 sm:p-8",
        "data-ocid": "profile.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col sm:flex-row items-center sm:items-end gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-24 h-24 sm:w-32 sm:h-32 ring-4 ring-primary/30 shadow-elevated flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary font-display text-3xl font-bold", children: initials }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 text-center sm:text-left", children: isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 max-w-sm mx-auto sm:mx-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "display-name",
                    className: "text-muted-foreground text-xs mb-1 block",
                    children: "Display Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "display-name",
                    "data-ocid": "profile.display_name.input",
                    value: editName,
                    onChange: (e) => setEditName(e.target.value),
                    placeholder: "Your display name",
                    maxLength: 50,
                    className: "bg-background border-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": "profile.save_button",
                    onClick: handleSave,
                    disabled: isSaving,
                    size: "sm",
                    className: "font-medium",
                    children: isSaving ? "Saving…" : "Save changes"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": "profile.cancel_button",
                    variant: "outline",
                    size: "sm",
                    onClick: () => {
                      setEditName((profile == null ? void 0 : profile.name) || "");
                      setIsEditing(false);
                    },
                    children: "Cancel"
                  }
                )
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground", children: displayName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/60 text-xs mt-2 font-mono", children: truncatedPrincipal }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "profile.edit_button",
                  variant: "outline",
                  size: "sm",
                  className: "mt-3",
                  onClick: () => setIsEditing(true),
                  children: "Edit profile"
                }
              )
            ] }) })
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
        "data-ocid": "profile.stats.section",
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Your Uploads" }),
            songs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
              songs.length,
              " ",
              songs.length === 1 ? "song" : "songs"
            ] })
          ] }),
          songs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "profile.songs.empty_state",
              className: "flex flex-col items-center justify-center py-16 gap-4 bg-card border border-dashed border-border rounded-xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "🎵" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No songs yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Upload your first track and share it with the world." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": "profile.upload_button",
                    onClick: () => navigate({ to: "/upload" }),
                    className: "mt-1",
                    children: "Upload a song"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "profile.songs.list",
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
  Profile as default
};
