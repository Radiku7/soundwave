import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckCircle2,
  ImageIcon,
  Music,
  Upload as UploadIcon,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { useAuth } from "../hooks/use-auth";
import { useBackend } from "../hooks/use-backend";

// ── Constants ──────────────────────────────────────────────────────────────────
const MAX_AUDIO_MB = 50;
const MAX_IMG_MB = 5;
const AUDIO_MIME = ["audio/mpeg", "audio/mp3"];
const IMAGE_MIME = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function bytesToMB(bytes: number) {
  return bytes / (1024 * 1024);
}

function validateAudio(file: File): string | null {
  if (
    !AUDIO_MIME.includes(file.type) &&
    !file.name.toLowerCase().endsWith(".mp3")
  ) {
    return "Only MP3 files are allowed.";
  }
  if (bytesToMB(file.size) > MAX_AUDIO_MB) {
    return `Audio file must be under ${MAX_AUDIO_MB} MB.`;
  }
  return null;
}

function validateImage(file: File): string | null {
  if (!IMAGE_MIME.includes(file.type)) {
    return "Image must be JPG, PNG, WebP, or GIF.";
  }
  if (bytesToMB(file.size) > MAX_IMG_MB) {
    return `Thumbnail must be under ${MAX_IMG_MB} MB.`;
  }
  return null;
}

async function fileToExternalBlob(
  file: File,
  onProgress?: (pct: number) => void,
): Promise<ExternalBlob> {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let blob = ExternalBlob.fromBytes(bytes);
  if (onProgress) {
    blob = blob.withUploadProgress(onProgress);
  }
  return blob;
}

// ── FileDropzone ───────────────────────────────────────────────────────────────
interface DropzoneProps {
  label: string;
  accept: string;
  icon: React.ReactNode;
  file: File | null;
  preview?: string | null;
  error?: string | null;
  disabled?: boolean;
  dataOcid: string;
  onFile: (file: File) => void;
  onClear: () => void;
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
  onClear,
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) onFile(dropped);
    },
    [onFile],
  );

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-foreground">{label}</Label>

      {file ? (
        <div
          className="relative flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3"
          data-ocid={dataOcid}
        >
          {preview ? (
            <img
              src={preview}
              alt="thumbnail preview"
              className="h-12 w-12 rounded object-cover flex-shrink-0"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded bg-primary/10 flex-shrink-0 text-primary">
              {icon}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {file.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {bytesToMB(file.size).toFixed(1)} MB
            </p>
          </div>
          <button
            type="button"
            aria-label="Remove file"
            onClick={onClear}
            disabled={disabled}
            className="flex-shrink-0 rounded p-1 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40"
            data-ocid={`${dataOcid}_clear`}
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          data-ocid={dataOcid}
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={[
            "w-full rounded-lg border-2 border-dashed px-6 py-8 text-center transition-smooth",
            dragging
              ? "border-primary bg-primary/5"
              : error
                ? "border-destructive bg-destructive/5"
                : "border-border bg-muted/20 hover:border-primary/60 hover:bg-primary/5",
            disabled ? "pointer-events-none opacity-50" : "cursor-pointer",
          ].join(" ")}
        >
          <div className="flex flex-col items-center gap-2 pointer-events-none">
            <div className="text-muted-foreground">{icon}</div>
            <p className="text-sm text-muted-foreground">
              Drag & drop or{" "}
              <span className="text-primary font-medium">browse</span>
            </p>
          </div>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) onFile(picked);
          e.target.value = "";
        }}
      />

      {error && (
        <p
          className="flex items-center gap-1 text-xs text-destructive"
          data-ocid={`${dataOcid}_error`}
        >
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

// ── ProgressBar ────────────────────────────────────────────────────────────────
function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{Math.round(value)}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ ease: "easeOut", duration: 0.3 }}
        />
      </div>
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────────
export default function Upload() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [thumbPreview, setThumbPreview] = useState<string | null>(null);

  const [audioError, setAudioError] = useState<string | null>(null);
  const [thumbError, setThumbError] = useState<string | null>(null);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [artistError, setArtistError] = useState<string | null>(null);

  const [uploading, setUploading] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [thumbProgress, setThumbProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // ── Auth guard ──────────────────────────────────────────────────────────────
  if (!authLoading && !isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4 text-center"
        data-ocid="upload.auth_required"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <UploadIcon className="text-primary" size={28} />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-display font-semibold text-foreground">
            Sign in to upload music
          </h2>
          <p className="text-sm text-muted-foreground">
            You need to be logged in to share your tracks.
          </p>
        </div>
        <Button onClick={login} data-ocid="upload.login_button">
          Sign in with Internet Identity
        </Button>
      </div>
    );
  }

  // ── File handlers ───────────────────────────────────────────────────────────
  function handleAudioFile(file: File) {
    const err = validateAudio(file);
    setAudioError(err);
    setAudioFile(err ? null : file);
  }

  function handleThumbFile(file: File) {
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

  // ── Form validation ─────────────────────────────────────────────────────────
  function validateForm(): boolean {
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

  // ── Submit ──────────────────────────────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm() || !actor || !audioFile) return;

    setUploading(true);
    setAudioProgress(0);
    setThumbProgress(0);

    try {
      const audioBlob = await fileToExternalBlob(audioFile, (pct) =>
        setAudioProgress(pct),
      );

      let thumbBlob: ExternalBlob;
      if (thumbFile) {
        thumbBlob = await fileToExternalBlob(thumbFile, (pct) =>
          setThumbProgress(pct),
        );
      } else {
        // 1×1 transparent PNG as placeholder
        const placeholder = new Uint8Array([
          137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0,
          1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68,
          65, 84, 120, 156, 98, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45, 180, 0, 0, 0,
          0, 73, 69, 78, 68, 174, 66, 96, 130,
        ]);
        thumbBlob = ExternalBlob.fromBytes(placeholder);
      }

      const song = await actor.uploadSong(
        title.trim(),
        artist.trim(),
        audioBlob,
        thumbBlob,
      );

      setUploadSuccess(true);
      toast.success("Track uploaded successfully!");
      setTimeout(() => {
        void navigate({ to: `/song/${song.id.toString()}` });
      }, 1200);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Upload failed. Please try again.";
      toast.error(msg);
    } finally {
      setUploading(false);
    }
  }

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mx-auto max-w-xl px-4 py-10"
      data-ocid="upload.page"
    >
      <div className="mb-8 space-y-1">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Upload a Track
        </h1>
        <p className="text-sm text-muted-foreground">
          Share your music with the community.
        </p>
      </div>

      {uploadSuccess ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center gap-4 py-16 text-center"
          data-ocid="upload.success_state"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="text-primary" size={32} />
          </div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Track uploaded!
          </h2>
          <p className="text-sm text-muted-foreground">
            Redirecting you to your song…
          </p>
        </motion.div>
      ) : (
        <Card
          className="border-border bg-card shadow-elevated"
          data-ocid="upload.form_card"
        >
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Track details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                void handleSubmit(e);
              }}
              noValidate
              className="space-y-6"
            >
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-medium">
                  Track title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g. Neon Midnight"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (e.target.value.trim()) setTitleError(null);
                  }}
                  onBlur={() => {
                    if (!title.trim()) setTitleError("Title is required.");
                  }}
                  disabled={uploading}
                  className={
                    titleError
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                  data-ocid="upload.title_input"
                />
                {titleError && (
                  <p
                    className="flex items-center gap-1 text-xs text-destructive"
                    data-ocid="upload.title_input.field_error"
                  >
                    <AlertCircle size={12} />
                    {titleError}
                  </p>
                )}
              </div>

              {/* Artist */}
              <div className="space-y-2">
                <Label htmlFor="artist" className="text-sm font-medium">
                  Artist name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="artist"
                  placeholder="e.g. Aurora Vega"
                  value={artist}
                  onChange={(e) => {
                    setArtist(e.target.value);
                    if (e.target.value.trim()) setArtistError(null);
                  }}
                  onBlur={() => {
                    if (!artist.trim())
                      setArtistError("Artist name is required.");
                  }}
                  disabled={uploading}
                  className={
                    artistError
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                  data-ocid="upload.artist_input"
                />
                {artistError && (
                  <p
                    className="flex items-center gap-1 text-xs text-destructive"
                    data-ocid="upload.artist_input.field_error"
                  >
                    <AlertCircle size={12} />
                    {artistError}
                  </p>
                )}
              </div>

              {/* Audio file */}
              <FileDropzone
                label="MP3 file *"
                accept=".mp3,audio/mpeg"
                icon={<Music size={24} />}
                file={audioFile}
                error={audioError}
                disabled={uploading}
                dataOcid="upload.audio_dropzone"
                onFile={handleAudioFile}
                onClear={clearAudio}
              />

              {/* Thumbnail */}
              <FileDropzone
                label="Thumbnail (optional)"
                accept="image/*"
                icon={<ImageIcon size={24} />}
                file={thumbFile}
                preview={thumbPreview}
                error={thumbError}
                disabled={uploading}
                dataOcid="upload.thumbnail_dropzone"
                onFile={handleThumbFile}
                onClear={clearThumb}
              />

              {/* Progress */}
              {uploading && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-3 rounded-lg bg-muted/30 p-4 overflow-hidden"
                  data-ocid="upload.loading_state"
                >
                  <ProgressBar value={audioProgress} label="Uploading audio…" />
                  {thumbFile && (
                    <ProgressBar
                      value={thumbProgress}
                      label="Uploading thumbnail…"
                    />
                  )}
                </motion.div>
              )}

              {/* Submit */}
              <Button
                type="submit"
                className="w-full"
                disabled={uploading || isFetching || !actor}
                data-ocid="upload.submit_button"
              >
                {uploading ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 1,
                        ease: "linear",
                      }}
                      className="inline-block h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                    />
                    Uploading…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <UploadIcon size={16} />
                    Upload track
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
