"use client";

import React, { useEffect, useRef } from "react";
import type { Locale, ProjectMedia } from "@/content/types";
import { usePrefersReducedMotion } from "./Providers";

interface ScreenProps {
  media: ProjectMedia;
  locale: Locale;
  /** Load right away (above the fold). */
  eager?: boolean;
  /** Keep a video on its poster, e.g. when it is not the visible preview. */
  paused?: boolean;
  className?: string;
}

/** A real capture of an app: a still image or a short silent loop. */
export function Screen({ media, locale, eager = false, paused = false, className = "" }: ScreenProps) {
  const alt = media.alt[locale];
  const shape = media.device === "phone" ? "screen screen-phone" : "screen";
  const classes = `${shape} ${className}`;

  if (media.kind === "video") {
    return (
      <LoopingVideo
        media={media}
        label={alt}
        paused={paused}
        eager={eager}
        className={classes}
      />
    );
  }

  return (
    // Static export: next/image optimisation is off, captures are pre-sized WebP.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={media.src}
      alt={alt}
      width={media.width}
      height={media.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={classes}
    />
  );
}

function LoopingVideo({
  media,
  label,
  paused,
  eager,
  className,
}: {
  media: ProjectMedia;
  label: string;
  paused: boolean;
  eager: boolean;
  className: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  // Play only while on screen; stay on the poster under reduced motion.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const stop = () => {
      try {
        video.pause();
      } catch {
        // Some environments (tests) don't implement media playback.
      }
    };

    if (reduceMotion || paused) {
      stop();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.play()?.catch(() => {});
        } else {
          stop();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [paused, reduceMotion]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      poster={media.poster}
      width={media.width}
      height={media.height}
      aria-label={label}
      controls={reduceMotion}
      className={className}
    >
      <source src={media.src} type="video/mp4" />
    </video>
  );
}
