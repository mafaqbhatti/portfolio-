import React from "react";

interface TodoMarkerProps {
  label: string;
  className?: string;
}

export function TodoMarker({ label, className = "" }: TodoMarkerProps) {
  // If in development, render prominently highlighted
  if (process.env.NODE_ENV !== "production") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2 py-0.5 my-0.5 rounded text-[11px] font-mono font-medium bg-accent-subtle text-cyan border border-border ${className}`}
        title="Owner action required: replace with verified data"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
        <span>{label}</span>
      </span>
    );
  }

  // Fallback for safety (though check-todos blocks production builds)
  return null;
}
