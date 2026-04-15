interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function LoadingSpinner({
  size = "md",
  label = "Loading...",
}: LoadingSpinnerProps) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div
      className="flex flex-col items-center justify-center gap-3"
      aria-label={label}
      aria-live="polite"
    >
      <div className={`relative ${sizes[size]}`}>
        {/* Outer ring */}
        <span
          className={`block ${sizes[size]} rounded-full border-2 border-muted animate-spin`}
          style={{ borderTopColor: "oklch(var(--primary))" }}
        />
        {/* Inner pulse dot */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-play" />
        </span>
      </div>
      {label && (
        <p className="text-muted-foreground text-sm animate-pulse-play">
          {label}
        </p>
      )}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[40vh]">
      <LoadingSpinner size="lg" label="Loading music..." />
    </div>
  );
}
