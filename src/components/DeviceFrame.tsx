"use client";

import React from "react";
import { Lock } from "lucide-react";

interface DeviceFrameProps {
  frameType: "macos" | "browser";
  title: string;
  src: string;
  alt: string;
  mobileOverlaySrc?: string;
  mobileOverlayAlt?: string;
  priority?: boolean;
}

export function DeviceFrame({
  frameType,
  title,
  src,
  alt,
  mobileOverlaySrc,
  mobileOverlayAlt,
  priority = false,
}: DeviceFrameProps) {
  return (
    <div className="relative">
      <div className="surface-card-elevated group overflow-hidden rounded-2xl">
        {/* Hardware window chrome */}
        <div className="flex h-10 items-center gap-3 border-b border-white/[0.07] bg-surface-2/90 px-4">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#28C840]" />
          </div>

          {frameType === "browser" ? (
            <div className="mx-auto flex min-w-0 max-w-[68%] items-center gap-1.5 rounded-md border border-white/[0.07] bg-canvas/80 px-3 py-1 font-mono text-[11px] text-muted">
              <Lock className="h-2.5 w-2.5 shrink-0 text-status" aria-hidden="true" />
              <span className="truncate">{title}</span>
            </div>
          ) : (
            <div className="min-w-0 flex-1 truncate text-center font-mono text-[11px] text-muted">{title}</div>
          )}

          <div className="w-10 shrink-0" aria-hidden="true" />
        </div>

        {/* Screen viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </div>
      </div>

      {/* Optional overlapping mobile device mockup */}
      {mobileOverlaySrc && (
        <div className="surface-card-elevated absolute -right-2 -bottom-4 hidden w-[26%] max-w-[140px] overflow-hidden rounded-[22px] border border-white/15 bg-surface p-1.5 shadow-2xl sm:block">
          <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/15" aria-hidden="true" />
          <div className="overflow-hidden rounded-[16px] bg-canvas">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mobileOverlaySrc}
              alt={mobileOverlayAlt || alt}
              loading="lazy"
              className="aspect-[9/19] w-full object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
