"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  Copy,
  Sparkles,
} from "lucide-react";
import { contactInfo, dictionary, proofMetrics } from "@/content/data";
import { DeviceFrame } from "./DeviceFrame";
import { useLanguage } from "./Providers";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Hero() {
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);
  const t = dictionary[locale].hero;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(contactInfo.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      {/* Ambient radial glow + subtle dot grid */}
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="dot-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-ink shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
              </span>
              <span>{t.status}</span>
            </div>

            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {t.eyebrow}
            </p>

            <h1 className="font-display text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {t.titleStart}
              <span className="bg-gradient-to-r from-ink via-ink to-accent bg-clip-text text-transparent">
                {t.titleAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent-hover"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={contactInfo.resumePdf}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-white/25 hover:bg-surface-2"
              >
                <span>{t.secondaryCta}</span>
                <ArrowDownToLine className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-muted">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-surface/60 px-3 py-1.5 font-mono transition-colors hover:border-white/20 hover:text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub ↗</span>
              </a>

              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-surface/60 px-3 py-1.5 font-mono transition-colors hover:border-white/20 hover:text-ink"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn ↗</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-surface/60 px-3 py-1.5 font-mono transition-colors hover:border-white/20 hover:text-ink"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-status" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? t.emailCopied : t.copyEmail}</span>
              </button>
            </div>
          </motion.div>

          {/* Right column: live product preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <a href="#project-mastersync" className="block rounded-2xl transition-transform hover:-translate-y-0.5">
              <DeviceFrame
                frameType="macos"
                title="masterSync · macOS"
                src="/projects/mastersync/tour-escuro.gif"
                alt={t.showcaseCaption}
                priority
              />
            </a>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-muted">
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{t.showcaseBadge}</span>
              </span>
              <span className="truncate font-mono text-[11px] text-subtle">
                {t.showcaseCaption}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Proof metrics strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 lg:grid-cols-4 lg:gap-4">
          {proofMetrics.map((metric) => (
            <div
              key={metric.value}
              className="surface-card rounded-xl px-4 py-3.5"
            >
              <div className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-muted">
                {metric.label[locale]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
