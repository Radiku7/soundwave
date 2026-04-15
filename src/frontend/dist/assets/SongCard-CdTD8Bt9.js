import { f as usePlayer, j as jsxRuntimeExports, L as Link, B as Button, h as Play } from "./index-nFGMOVvt.js";
import { B as Badge, H as Heart } from "./badge-ChL2omWa.js";
function SongCard({ song, index, queue }) {
  var _a, _b;
  const { togglePlay, currentSong, isPlaying } = usePlayer();
  const isCurrentlyPlaying = (currentSong == null ? void 0 : currentSong.id) === song.id && isPlaying;
  const ocid = index !== void 0 ? `song-card.item.${index}` : "song-card.item";
  const songIdStr = song.id.toString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": ocid,
      className: "group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 transition-smooth hover:shadow-elevated",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/song/$id",
            params: { id: songIdStr },
            className: "block relative aspect-square overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: song.thumbnailUrl,
                  alt: `${song.title} by ${song.artist}`,
                  className: "w-full h-full object-cover transition-smooth group-hover:scale-105"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": `song-card.play_button.${index ?? 0}`,
                  size: "icon",
                  className: "w-12 h-12 rounded-full bg-primary shadow-elevated animate-slide-up",
                  onClick: (e) => {
                    e.preventDefault();
                    togglePlay(song, queue);
                  },
                  "aria-label": isCurrentlyPlaying ? "Pause" : "Play",
                  children: isCurrentlyPlaying ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-0.5 h-4 bg-primary-foreground animate-pulse-play rounded-full" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-0.5 h-4 bg-primary-foreground animate-pulse-play rounded-full [animation-delay:0.2s]" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-0.5 h-4 bg-primary-foreground animate-pulse-play rounded-full [animation-delay:0.4s]" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-5 h-5 fill-current" })
                }
              ) }),
              isCurrentlyPlaying && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary text-primary-foreground text-xs px-2 py-0.5", children: "Playing" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/song/$id", params: { id: songIdStr }, className: "block", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground truncate text-sm hover:text-primary transition-colors", children: song.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs truncate mt-0.5", children: song.artist })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs truncate min-w-0", children: [
              "by",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/profile/$principal",
                  params: { principal: ((_b = (_a = song.uploader) == null ? void 0 : _a.toText) == null ? void 0 : _b.call(_a)) ?? "" },
                  className: "hover:text-primary transition-colors",
                  children: song.uploaderName
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground text-xs flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3 h-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: song.likeCount.toString() })
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  SongCard as S
};
