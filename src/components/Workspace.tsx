"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CARD_IDS } from "@/content/ui";
import { ALL_LAYERS, type LofiEngine, type LofiLayer } from "@/lib/lofi";
import { usePrefersReducedMotion } from "./Providers";

export type Phase = "amanhecer" | "dia" | "entardecer" | "noite" | "madrugada";
export type LightPref = "auto" | "day" | "night";
export type Scene = "day" | "night";

export function phaseFor(hour: number): Phase {
  if (hour < 5) return "madrugada";
  if (hour < 9) return "amanhecer";
  if (hour < 17) return "dia";
  if (hour < 21) return "entardecer";
  return "noite";
}

/** Late evening and the small hours turn the desk into the night café. */
export function sceneFor(phase: Phase, pref: LightPref): Scene {
  if (pref !== "auto") return pref;
  return phase === "noite" || phase === "madrugada" ? "night" : "day";
}

const LIGHT_KEY = "wayss-light";
const LIGHT_EVENT = "wayss-light-change";

function subscribeLight(cb: () => void) {
  window.addEventListener(LIGHT_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(LIGHT_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function readLight(): LightPref {
  try {
    const v = window.localStorage.getItem(LIGHT_KEY);
    return v === "day" || v === "night" ? v : "auto";
  } catch {
    return "auto";
  }
}

/** Live clock, re-rendering on the minute. `null` until mounted (static HTML has no time). */
export function useNow(intervalMs = 15000): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

interface RadioState {
  playing: boolean;
  busy: boolean;
  layers: Record<LofiLayer, boolean>;
  volume: number;
  toggle: () => void;
  setLayer: (layer: LofiLayer, on: boolean) => void;
  setVolume: (v: number) => void;
  engine: React.RefObject<LofiEngine | null>;
}

type Dialog = "about" | "trash" | null;

interface WorkspaceValue {
  phase: Phase;
  pref: LightPref;
  scene: Scene;
  setPref: (p: LightPref) => void;
  bitmode: boolean;
  setBitmode: (on: boolean) => void;
  current: number;
  jumpTo: (id: string) => void;
  step: (dir: 1 | -1) => void;
  dialog: Dialog;
  setDialog: (d: Dialog) => void;
  radio: RadioState;
  startedAt: number;
}

const WorkspaceContext = createContext<WorkspaceValue | null>(null);

const DEFAULT_LAYERS: Record<LofiLayer, boolean> = {
  piano: true,
  batida: true,
  vinil: true,
  chuva: false,
  teclado: false,
};

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();
  const now = useNow(60000);
  const phase = now ? phaseFor(now.getHours()) : "dia";
  const pref = useSyncExternalStore(subscribeLight, readLight, () => "auto" as LightPref);
  const scene = sceneFor(phase, pref);
  const [bitmode, setBitmode] = useState(false);
  const [current, setCurrent] = useState(0);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [startedAt] = useState(() => Date.now());

  const setPref = useCallback((p: LightPref) => {
    try {
      if (p === "auto") window.localStorage.removeItem(LIGHT_KEY);
      else window.localStorage.setItem(LIGHT_KEY, p);
    } catch {
      // storage may be unavailable
    }
    window.dispatchEvent(new Event(LIGHT_EVENT));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.scene = scene;
    root.dataset.phase = phase;
    root.dataset.bitmode = bitmode ? "on" : "off";
  }, [scene, phase, bitmode]);

  // Night defaults: rain and keyboard come in with the café.
  const [layers, setLayers] = useState<Record<LofiLayer, boolean>>(DEFAULT_LAYERS);
  const [layersTouched, setLayersTouched] = useState(false);
  const effectiveLayers = useMemo(
    () => (layersTouched ? layers : { ...layers, chuva: scene === "night", teclado: scene === "night" }),
    [layers, layersTouched, scene]
  );
  const [volume, setVolumeState] = useState(0.7);
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const engine = useRef<LofiEngine | null>(null);

  useEffect(() => {
    const e = engine.current;
    if (!e) return;
    ALL_LAYERS.forEach((l) => e.setLayer(l, effectiveLayers[l], volume));
  }, [effectiveLayers, volume, playing]);

  const toggle = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (!engine.current) {
        const { LofiEngine } = await import("@/lib/lofi");
        engine.current = new LofiEngine();
      }
      if (playing) {
        setPlaying(false);
        await engine.current.stop();
      } else {
        ALL_LAYERS.forEach((l) => engine.current!.setLayer(l, effectiveLayers[l], volume));
        await engine.current.start();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    } finally {
      setBusy(false);
    }
  }, [busy, playing, effectiveLayers, volume]);

  const setLayer = useCallback(
    (layer: LofiLayer, on: boolean) => {
      setLayersTouched(true);
      setLayers({ ...effectiveLayers, [layer]: on });
    },
    [effectiveLayers]
  );

  // Track which card is on screen for the dock and the card counter.
  useEffect(() => {
    const els = CARD_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.intersectionRatio));
        let best = 0;
        let bestRatio = -1;
        CARD_IDS.forEach((id, i) => {
          const r = visible.get(id) ?? 0;
          if (r > bestRatio + 0.05) {
            best = i;
            bestRatio = r;
          }
        });
        setCurrent(best);
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.75], rootMargin: "-30% 0px -30% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const jumpTo = useCallback(
    (id: string) => {
      const el = document.getElementById(id.replace(/^#/, ""));
      if (!el) return;
      el.scrollIntoView?.({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      const heading = el.querySelector<HTMLElement>("h1, h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
      if (!reduceMotion) {
        el.classList.remove("arrive");
        void el.offsetWidth;
        el.classList.add("arrive");
        window.setTimeout(() => el.classList.remove("arrive"), 900);
      }
      try {
        history.replaceState(null, "", el.id === "top" ? window.location.pathname : `#${el.id}`);
      } catch {
        // ignore
      }
    },
    [reduceMotion]
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      const next = Math.min(CARD_IDS.length - 1, Math.max(0, current + dir));
      jumpTo(CARD_IDS[next]);
    },
    [current, jumpTo]
  );

  // In-page anchors flip cards with the stack transition.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const a = (event.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      jumpTo(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [jumpTo]);

  // ← → flip through the stack; the Konami code goes back to 1987.
  useEffect(() => {
    const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = k === konami[pos] ? pos + 1 : k === konami[0] ? 1 : 0;
      if (pos === konami.length) {
        pos = 0;
        setBitmode((b) => !b);
        return;
      }
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable], [role='dialog'], [role='menu']")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const value: WorkspaceValue = {
    phase,
    pref,
    scene,
    setPref,
    bitmode,
    setBitmode,
    current,
    jumpTo,
    step,
    dialog,
    setDialog,
    startedAt,
    radio: {
      playing,
      busy,
      layers: effectiveLayers,
      volume,
      toggle,
      setLayer,
      setVolume: setVolumeState,
      engine,
    },
  };

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace(): WorkspaceValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
}
