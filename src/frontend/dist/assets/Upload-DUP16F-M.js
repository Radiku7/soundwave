import { c as createLucideIcon, j as jsxRuntimeExports, d as cn, g as useAuth, u as useBackend, a as useNavigate, r as reactExports, U as Upload$1, B as Button, I as Input, C as CircleAlert, M as Music, i as ExternalBlob } from "./index-nFGMOVvt.js";
import { L as Label } from "./label-BUFjEW1V.js";
import { u as ue } from "./index-Vrmy7TTi.js";
import { m as motion } from "./proxy-CXi25vDV.js";
import { X } from "./x-D_O7FMuE.js";
import "./index-BH5h0yL7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-title",
      className: cn("leading-none font-semibold", className),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
const MAX_AUDIO_MB = 50;
const MAX_IMG_MB = 5;
const AUDIO_MIME = ["audio/mpeg", "audio/mp3"];
const IMAGE_MIME = ["image/jpeg", "image/png", "image/webp", "image/gif"];
function bytesToMB(bytes) {
  return bytes / (1024 * 1024);
}
function validateAudio(file) {
  if (!AUDIO_MIME.includes(file.type) && !file.name.toLowerCase().endsWith(".mp3")) {
    return "Only MP3 files are allowed.";
  }
  if (bytesToMB(file.size) > MAX_AUDIO_MB) {
    return `Audio file must be under ${MAX_AUDIO_MB} MB.`;
  }
  return null;
}
function validateImage(file) {
  if (!IMAGE_MIME.includes(file.type)) {
    return "Image must be JPG, PNG, WebP, or GIF.";
  }
  if (bytesToMB(file.size) > MAX_IMG_MB) {
    return `Thumbnail must be under ${MAX_IMG_MB} MB.`;
  }
  return null;
}
async function fileToExternalBlob(file, onProgress) {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let blob = ExternalBlob.fromBytes(bytes);
  if (onProgress) {
    blob = blob.withUploadProgress(onProgress);
  }
  return blob;
}
function FileDropzone({
  label,
  accept,
  icon,
  file,
  preview,
  error,
  disabled,
  dataOcid,
  onFile,
  onClear
}) {
  const inputRef = reactExports.useRef(null);
  const [dragging, setDragging] = reactExports.useState(false);
  const handleDrop = reactExports.useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) onFile(dropped);
    },
    [onFile]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium text-foreground", children: label }),
    file ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3",
        "data-ocid": dataOcid,
        children: [
          preview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: preview,
              alt: "thumbnail preview",
              className: "h-12 w-12 rounded object-cover flex-shrink-0"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded bg-primary/10 flex-shrink-0 text-primary", children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground", children: file.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              bytesToMB(file.size).toFixed(1),
              " MB"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Remove file",
              onClick: onClear,
              disabled,
              className: "flex-shrink-0 rounded p-1 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40",
              "data-ocid": `${dataOcid}_clear`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": dataOcid,
        disabled,
        onClick: () => {
          var _a;
          return (_a = inputRef.current) == null ? void 0 : _a.click();
        },
        onDragOver: (e) => {
          e.preventDefault();
          setDragging(true);
        },
        onDragLeave: () => setDragging(false),
        onDrop: handleDrop,
        className: [
          "w-full rounded-lg border-2 border-dashed px-6 py-8 text-center transition-smooth",
          dragging ? "border-primary bg-primary/5" : error ? "border-destructive bg-destructive/5" : "border-border bg-muted/20 hover:border-primary/60 hover:bg-primary/5",
          disabled ? "pointer-events-none opacity-50" : "cursor-pointer"
        ].join(" "),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 pointer-events-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground", children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Drag & drop or",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "browse" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref: inputRef,
        type: "file",
        accept,
        className: "hidden",
        onChange: (e) => {
          var _a;
          const picked = (_a = e.target.files) == null ? void 0 : _a[0];
          if (picked) onFile(picked);
          e.target.value = "";
        }
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: "flex items-center gap-1 text-xs text-destructive",
        "data-ocid": `${dataOcid}_error`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
          error
        ]
      }
    )
  ] });
}
function ProgressBar({ value, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        Math.round(value),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "h-full rounded-full bg-primary",
        initial: { width: 0 },
        animate: { width: `${value}%` },
        transition: { ease: "easeOut", duration: 0.3 }
      }
    ) })
  ] });
}
function Upload() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();
  const [title, setTitle] = reactExports.useState("");
  const [artist, setArtist] = reactExports.useState("");
  const [audioFile, setAudioFile] = reactExports.useState(null);
  const [thumbFile, setThumbFile] = reactExports.useState(null);
  const [thumbPreview, setThumbPreview] = reactExports.useState(null);
  const [audioError, setAudioError] = reactExports.useState(null);
  const [thumbError, setThumbError] = reactExports.useState(null);
  const [titleError, setTitleError] = reactExports.useState(null);
  const [artistError, setArtistError] = reactExports.useState(null);
  const [uploading, setUploading] = reactExports.useState(false);
  const [audioProgress, setAudioProgress] = reactExports.useState(0);
  const [thumbProgress, setThumbProgress] = reactExports.useState(0);
  const [uploadSuccess, setUploadSuccess] = reactExports.useState(false);
  if (!authLoading && !isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4 text-center",
        "data-ocid": "upload.auth_required",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload$1, { className: "text-primary", size: 28 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-semibold text-foreground", children: "Sign in to upload music" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "You need to be logged in to share your tracks." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: login, "data-ocid": "upload.login_button", children: "Sign in with Internet Identity" })
        ]
      }
    );
  }
  function handleAudioFile(file) {
    const err = validateAudio(file);
    setAudioError(err);
    setAudioFile(err ? null : file);
  }
  function handleThumbFile(file) {
    const err = validateImage(file);
    setThumbError(err);
    if (!err) {
      setThumbFile(file);
      const url = URL.createObjectURL(file);
      if (thumbPreview) URL.revokeObjectURL(thumbPreview);
      setThumbPreview(url);
    } else {
      setThumbFile(null);
      setThumbPreview(null);
    }
  }
  function clearAudio() {
    setAudioFile(null);
    setAudioError(null);
    setAudioProgress(0);
  }
  function clearThumb() {
    if (thumbPreview) URL.revokeObjectURL(thumbPreview);
    setThumbFile(null);
    setThumbPreview(null);
    setThumbError(null);
    setThumbProgress(0);
  }
  function validateForm() {
    let valid = true;
    if (!title.trim()) {
      setTitleError("Title is required.");
      valid = false;
    } else {
      setTitleError(null);
    }
    if (!artist.trim()) {
      setArtistError("Artist name is required.");
      valid = false;
    } else {
      setArtistError(null);
    }
    if (!audioFile) {
      setAudioError("Please select an MP3 file.");
      valid = false;
    }
    return valid;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm() || !actor || !audioFile) return;
    setUploading(true);
    setAudioProgress(0);
    setThumbProgress(0);
    try {
      const audioBlob = await fileToExternalBlob(
        audioFile,
        (pct) => setAudioProgress(pct)
      );
      let thumbBlob;
      if (thumbFile) {
        thumbBlob = await fileToExternalBlob(
          thumbFile,
          (pct) => setThumbProgress(pct)
        );
      } else {
        const placeholder = new Uint8Array([
          137,
          80,
          78,
          71,
          13,
          10,
          26,
          10,
          0,
          0,
          0,
          13,
          73,
          72,
          68,
          82,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          1,
          8,
          6,
          0,
          0,
          0,
          31,
          21,
          196,
          137,
          0,
          0,
          0,
          10,
          73,
          68,
          65,
          84,
          120,
          156,
          98,
          0,
          1,
          0,
          0,
          5,
          0,
          1,
          13,
          10,
          45,
          180,
          0,
          0,
          0,
          0,
          73,
          69,
          78,
          68,
          174,
          66,
          96,
          130
        ]);
        thumbBlob = ExternalBlob.fromBytes(placeholder);
      }
      const song = await actor.uploadSong(
        title.trim(),
        artist.trim(),
        audioBlob,
        thumbBlob
      );
      setUploadSuccess(true);
      ue.success("Track uploaded successfully!");
      setTimeout(() => {
        void navigate({ to: `/song/${song.id.toString()}` });
      }, 1200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed. Please try again.";
      ue.error(msg);
    } finally {
      setUploading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, ease: "easeOut" },
      className: "mx-auto max-w-xl px-4 py-10",
      "data-ocid": "upload.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Upload a Track" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Share your music with the community." })
        ] }),
        uploadSuccess ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { scale: 0.9, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            className: "flex flex-col items-center gap-4 py-16 text-center",
            "data-ocid": "upload.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "text-primary", size: 32 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Track uploaded!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Redirecting you to your song…" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border bg-card shadow-elevated",
            "data-ocid": "upload.form_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-semibold text-foreground", children: "Track details" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "form",
                {
                  onSubmit: (e) => {
                    void handleSubmit(e);
                  },
                  noValidate: true,
                  className: "space-y-6",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "title", className: "text-sm font-medium", children: [
                        "Track title ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "title",
                          placeholder: "e.g. Neon Midnight",
                          value: title,
                          onChange: (e) => {
                            setTitle(e.target.value);
                            if (e.target.value.trim()) setTitleError(null);
                          },
                          onBlur: () => {
                            if (!title.trim()) setTitleError("Title is required.");
                          },
                          disabled: uploading,
                          className: titleError ? "border-destructive focus-visible:ring-destructive" : "",
                          "data-ocid": "upload.title_input"
                        }
                      ),
                      titleError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "flex items-center gap-1 text-xs text-destructive",
                          "data-ocid": "upload.title_input.field_error",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                            titleError
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "artist", className: "text-sm font-medium", children: [
                        "Artist name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "artist",
                          placeholder: "e.g. Aurora Vega",
                          value: artist,
                          onChange: (e) => {
                            setArtist(e.target.value);
                            if (e.target.value.trim()) setArtistError(null);
                          },
                          onBlur: () => {
                            if (!artist.trim())
                              setArtistError("Artist name is required.");
                          },
                          disabled: uploading,
                          className: artistError ? "border-destructive focus-visible:ring-destructive" : "",
                          "data-ocid": "upload.artist_input"
                        }
                      ),
                      artistError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "flex items-center gap-1 text-xs text-destructive",
                          "data-ocid": "upload.artist_input.field_error",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                            artistError
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      FileDropzone,
                      {
                        label: "MP3 file *",
                        accept: ".mp3,audio/mpeg",
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { size: 24 }),
                        file: audioFile,
                        error: audioError,
                        disabled: uploading,
                        dataOcid: "upload.audio_dropzone",
                        onFile: handleAudioFile,
                        onClear: clearAudio
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      FileDropzone,
                      {
                        label: "Thumbnail (optional)",
                        accept: "image/*",
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 24 }),
                        file: thumbFile,
                        preview: thumbPreview,
                        error: thumbError,
                        disabled: uploading,
                        dataOcid: "upload.thumbnail_dropzone",
                        onFile: handleThumbFile,
                        onClear: clearThumb
                      }
                    ),
                    uploading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, height: 0 },
                        animate: { opacity: 1, height: "auto" },
                        className: "space-y-3 rounded-lg bg-muted/30 p-4 overflow-hidden",
                        "data-ocid": "upload.loading_state",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { value: audioProgress, label: "Uploading audio…" }),
                          thumbFile && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            ProgressBar,
                            {
                              value: thumbProgress,
                              label: "Uploading thumbnail…"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "submit",
                        className: "w-full",
                        disabled: uploading || isFetching || !actor,
                        "data-ocid": "upload.submit_button",
                        children: uploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.span,
                            {
                              animate: { rotate: 360 },
                              transition: {
                                repeat: Number.POSITIVE_INFINITY,
                                duration: 1,
                                ease: "linear"
                              },
                              className: "inline-block h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                            }
                          ),
                          "Uploading…"
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload$1, { size: 16 }),
                          "Upload track"
                        ] })
                      }
                    )
                  ]
                }
              ) })
            ]
          }
        )
      ]
    }
  );
}
export {
  Upload as default
};
