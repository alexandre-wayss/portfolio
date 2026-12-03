/**
 * A tiny lo-fi generator built on the Web Audio API. Nothing is downloaded:
 * chords, beat, vinyl crackle, rain and keyboard clicks are synthesized live.
 * The engine only exists after the visitor presses play.
 */

export type LofiLayer = "piano" | "batida" | "vinil" | "chuva" | "teclado";

export const ALL_LAYERS: LofiLayer[] = ["piano", "batida", "vinil", "chuva", "teclado"];

const BPM = 70;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;

// Am9 – Dm9 – Gmaj7/B – Cmaj9, voiced low and soft (MIDI note numbers).
const PROGRESSION: number[][] = [
  [57, 60, 64, 67, 71],
  [50, 57, 60, 64, 65],
  [47, 55, 59, 62, 66],
  [48, 55, 59, 62, 64],
];
const BASS = [45, 38, 43, 36];

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

function noiseBuffer(ctx: AudioContext, seconds: number, kind: "white" | "pink" | "crackle") {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (kind === "white") d[i] = w;
    else if (kind === "pink") {
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    } else {
      // Sparse dust and the odd louder pop, like a well-loved record.
      const r = Math.random();
      d[i] = r > 0.9993 ? w * 0.9 : r > 0.996 ? w * 0.25 : w * 0.012;
    }
  }
  return buf;
}

export class LofiEngine {
  readonly ctx: AudioContext;
  readonly analyser: AnalyserNode;
  private master: GainNode;
  private bus: Record<LofiLayer, GainNode>;
  private timer: number | undefined;
  private nextBar = 0;
  private barIndex = 0;
  private white: AudioBuffer;
  private loops: AudioBufferSourceNode[] = [];
  private keysTimer: number | undefined;

  constructor() {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctx();
    const ctx = this.ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0;

    // Tape tone: a warm low-pass and a gentle compressor on the whole mix.
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 3800;
    tone.Q.value = 0.4;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.ratio.value = 3;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 64;
    this.master.connect(tone).connect(comp).connect(this.analyser).connect(ctx.destination);

    this.bus = Object.fromEntries(
      ALL_LAYERS.map((l) => {
        const g = ctx.createGain();
        g.gain.value = 0;
        g.connect(this.master);
        return [l, g];
      })
    ) as Record<LofiLayer, GainNode>;

    this.white = noiseBuffer(ctx, 1, "white");
    this.startBeds();
  }

  private startBeds() {
    const ctx = this.ctx;
    // Vinyl: crackle through a band-pass.
    const vinyl = ctx.createBufferSource();
    vinyl.buffer = noiseBuffer(ctx, 4, "crackle");
    vinyl.loop = true;
    const vbp = ctx.createBiquadFilter();
    vbp.type = "bandpass";
    vbp.frequency.value = 2400;
    vbp.Q.value = 0.6;
    const vg = ctx.createGain();
    vg.gain.value = 0.9;
    vinyl.connect(vbp).connect(vg).connect(this.bus.vinil);
    vinyl.start();

    // Rain: pink noise shaped into a soft hiss with a slow swell.
    const rain = ctx.createBufferSource();
    rain.buffer = noiseBuffer(ctx, 6, "pink");
    rain.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 400;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 5200;
    const rg = ctx.createGain();
    rg.gain.value = 0.55;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.15;
    lfo.connect(lfoGain).connect(rg.gain);
    lfo.start();
    rain.connect(hp).connect(lp).connect(rg).connect(this.bus.chuva);
    rain.start();

    this.loops.push(vinyl, rain);
  }

  private chord(notes: number[], t: number, dur: number) {
    const ctx = this.ctx;
    notes.forEach((m, i) => {
      const at = t + i * 0.018 + Math.random() * 0.012; // a slightly lazy strum
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = mtof(m);
      osc.detune.value = (Math.random() - 0.5) * 10;
      // Tape wow: a slow wobble in pitch.
      const wow = ctx.createOscillator();
      wow.frequency.value = 0.6;
      const wowG = ctx.createGain();
      wowG.gain.value = 6;
      wow.connect(wowG).connect(osc.detune);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(0.07, at + 0.03);
      env.gain.exponentialRampToValueAtTime(0.022, at + 1.2);
      env.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1500;
      osc.connect(lp).connect(env).connect(this.bus.piano);
      osc.start(at);
      wow.start(at);
      osc.stop(at + dur + 0.05);
      wow.stop(at + dur + 0.05);
    });
  }

  private bass(m: number, t: number, dur: number) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = mtof(m);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.22, t + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(env).connect(this.bus.piano);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  private kick(t: number) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.55, t);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    osc.connect(env).connect(this.bus.batida);
    osc.start(t);
    osc.stop(t + 0.4);
  }

  private hit(t: number, freq: number, q: number, level: number, decay: number, type: BiquadFilterType, dest: GainNode) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.white;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const env = ctx.createGain();
    env.gain.setValueAtTime(level, t);
    env.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    src.connect(f).connect(env).connect(dest);
    src.start(t, Math.random() * 0.5);
    src.stop(t + decay + 0.02);
  }

  private scheduleBar(t: number, i: number) {
    const c = i % PROGRESSION.length;
    this.chord(PROGRESSION[c], t, BAR * 0.98);
    this.bass(BASS[c], t, BEAT * 1.6);
    this.bass(BASS[c] + (i % 2 ? 7 : 12), t + BEAT * 2.5, BEAT * 1.2);
    const swing = BEAT * 0.09;
    // Lazy boom-bap: kick on 1 and the "and" of 3, snare on 2 and 4, swung hats.
    this.kick(t);
    this.kick(t + BEAT * 2.5);
    this.hit(t + BEAT, 1800, 0.8, 0.22, 0.18, "bandpass", this.bus.batida);
    this.hit(t + BEAT * 3, 1800, 0.8, 0.22, 0.18, "bandpass", this.bus.batida);
    for (let k = 0; k < 8; k++) {
      const at = t + k * (BEAT / 2) + (k % 2 ? swing : 0);
      this.hit(at, 8000, 1, k % 2 ? 0.035 : 0.055, 0.05, "highpass", this.bus.batida);
    }
  }

  private schedule = () => {
    const ahead = this.ctx.currentTime + 0.6;
    while (this.nextBar < ahead) {
      this.scheduleBar(this.nextBar, this.barIndex++);
      this.nextBar += BAR;
    }
  };

  private typeKeys = () => {
    // Bursts of mechanical-keyboard clicks, like someone coding nearby.
    const t = this.ctx.currentTime + 0.05;
    const n = 3 + Math.floor(Math.random() * 9);
    let at = t;
    for (let k = 0; k < n; k++) {
      this.hit(at, 2600 + Math.random() * 1600, 4, 0.12, 0.03, "bandpass", this.bus.teclado);
      at += 0.07 + Math.random() * 0.12;
    }
    this.keysTimer = window.setTimeout(this.typeKeys, 1200 + Math.random() * 3200);
  };

  async start() {
    await this.ctx.resume();
    const now = this.ctx.currentTime;
    if (this.timer === undefined) {
      this.nextBar = now + 0.1;
      this.timer = window.setInterval(this.schedule, 150);
      this.schedule();
      this.typeKeys();
    }
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(1, now + 0.8);
  }

  async stop() {
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 0.4);
    window.clearInterval(this.timer);
    window.clearTimeout(this.keysTimer);
    this.timer = undefined;
    await new Promise((r) => window.setTimeout(r, 450));
    if (this.timer === undefined) await this.ctx.suspend();
  }

  setLayer(layer: LofiLayer, on: boolean, volume: number) {
    const levels: Record<LofiLayer, number> = { piano: 1, batida: 0.8, vinil: 0.5, chuva: 0.45, teclado: 0.35 };
    const g = this.bus[layer].gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(on ? levels[layer] * volume : 0, now + 0.3);
  }
}
