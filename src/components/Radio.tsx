"use client";

import React, { useEffect, useRef } from "react";
import { ui } from "@/content/ui";
import { ALL_LAYERS } from "@/lib/lofi";
import { PixelIcon } from "./PixelIcon";
import { useLanguage, usePrefersReducedMotion } from "./Providers";
import { TitleBar } from "./Win";
import { useWorkspace } from "./Workspace";

const BARS = 12;

/** VU meter driven by the real audio analyser while playing. */
function Meter() {
  const { radio } = useWorkspace();
  const reduceMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const analyser = radio.engine.current?.analyser;
    if (!box) return;
    const bars = Array.from(box.children) as HTMLElement[];
    if (!radio.playing || !analyser || reduceMotion) {
      bars.forEach((b, i) => (b.style.transform = `scaleY(${radio.playing ? 0.55 : 0.12 + ((i * 7) % 5) * 0.04})`));
      return;
    }
    const data = new Uint8Array(analyser.frequencyBinCount);
    let raf = 0;
    let last = 0;
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 90) return; // a chunky, stepped meter, not a smooth one
      last = t;
      analyser.getByteFrequencyData(data);
      bars.forEach((b, i) => {
        const v = data[Math.min(data.length - 1, i + 1)] / 255;
        b.style.transform = `scaleY(${Math.max(0.08, Math.round(v * 8) / 8)})`;
      });
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [radio.playing, radio.engine, reduceMotion]);

  return (
    <div className="vu" ref={ref} aria-hidden="true">
      {Array.from({ length: BARS }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

export function PlayButton({ size = 46 }: { size?: number }) {
  const { locale } = useLanguage();
  const { radio } = useWorkspace();
  const t = ui[locale].radio;
  return (
    <button
      type="button"
      className="playb"
      style={{ width: size, height: size }}
      onClick={radio.toggle}
      aria-pressed={radio.playing}
      aria-label={radio.playing ? t.pause : t.play}
      aria-busy={radio.busy}
    >
      <PixelIcon name={radio.playing ? "pause" : "play"} size={Math.round(size * 0.45)} />
    </button>
  );
}

export function RadioControls() {
  const { locale } = useLanguage();
  const { radio, scene } = useWorkspace();
  const t = ui[locale].radio;
  const layers = scene === "night" ? ALL_LAYERS : ALL_LAYERS.filter((l) => l !== "teclado");
  const steps = [0.25, 0.5, 0.75, 1];

  return (
    <>
      <div className="radio-row">
        <PlayButton />
        <div>
          <b className="radio-station">{scene === "night" ? t.nightStation : t.dayStation}</b>
          <small className="mono-s">{t.synth} · 70 bpm</small>
        </div>
      </div>
      <Meter />
      <div className="layers">
        <div role="group" aria-label={t.layersLabel} className="layer-set">
          {layers.map((l) => (
            <button
              key={l}
              type="button"
              className="chip"
              aria-pressed={radio.layers[l]}
              onClick={() => radio.setLayer(l, !radio.layers[l])}
            >
              {t.layers[l]}
            </button>
          ))}
        </div>
        <div role="group" aria-label={t.volume} className="vol">
          {steps.map((s) => (
            <button
              key={s}
              type="button"
              aria-label={`${t.volume} ${Math.round(s * 100)}%`}
              aria-pressed={radio.volume >= s - 0.01}
              onClick={() => radio.setVolume(s)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

/** The detached radio window that sits on the wide desk. */
export function RadioWindow() {
  const { locale } = useLanguage();
  const t = ui[locale].radio;
  return (
    <section className="win radio" aria-label={t.title}>
      <TitleBar title={t.title} zoom={false} />
      <div className="radio-body">
        <RadioControls />
      </div>
    </section>
  );
}

/** Compact player for narrow screens, inside the Home card. */
export function MiniRadio() {
  const { locale } = useLanguage();
  const { scene } = useWorkspace();
  const t = ui[locale].radio;
  return (
    <div className="miniradio">
      <PlayButton size={34} />
      <b>{scene === "night" ? t.nightStation : t.dayStation}</b>
      <small className="mono-s">{t.live}</small>
    </div>
  );
}
