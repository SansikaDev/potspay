/** Bloom Field mesh — same motion as 21st.dev, coloured to PotsPay (teal + amber). */

export type BloomBlob = {
  hex: string;
  x: number;
  y: number;
  outer: number;
  p: number;
  p2: number;
};

export type BloomFieldOptions = {
  seed?: number;
  speed?: number;
  motionAmount?: number;
  motionReverse?: boolean;
  wave?: number;
  backdrop?: string;
  grain?: number;
  vignette?: number;
};

const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.400'/%3E%3C/svg%3E\")";

/** App palette: deep teal night, amber sun, slate, brand teal, soft teal. */
const BASE_BLOBS: Omit<BloomBlob, "p" | "p2">[] = [
  { hex: "#06201d", x: 65.23, y: 46.43, outer: 76.1 },
  { hex: "#fbbf24", x: 36.89, y: 64.3, outer: 62 },
  { hex: "#0f172a", x: 48.6, y: 23.14, outer: 41.1 },
  { hex: "#0f766e", x: 77.47, y: 83.94, outer: 55.1 },
  { hex: "#14b8a6", x: 8.82, y: 38.74, outer: 49.85 },
];

function phaseFromSeed(seed: number, salt: number): number {
  const n = Math.sin(seed * 0.000001 + salt * 12.9898) * 43758.5453123;
  return (n - Math.floor(n)) * Math.PI * 2;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = Number.parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function blobStops(hex: string, outer: number): string {
  const [r, g, b] = hexToRgb(hex);
  const o = outer;
  return [
    `rgba(${r}, ${g}, ${b}, 1) 0%`,
    `rgba(${r}, ${g}, ${b}, 0.844) ${o * 0.25}%`,
    `rgba(${r}, ${g}, ${b}, 0.5) ${o * 0.5}%`,
    `rgba(${r}, ${g}, ${b}, 0.156) ${o * 0.75}%`,
    `rgba(${r}, ${g}, ${b}, 0) ${o}%`,
  ].join(", ");
}

function buildBlobs(seed: number): BloomBlob[] {
  return BASE_BLOBS.map((b, i) => ({
    ...b,
    p: phaseFromSeed(seed, i * 2 + 1),
    p2: phaseFromSeed(seed, i * 2 + 17),
  }));
}

export function paintBloomField(
  el: HTMLElement,
  t: number,
  blobs: BloomBlob[],
  opts: Required<Pick<BloomFieldOptions, "speed" | "motionAmount" | "motionReverse" | "wave" | "backdrop" | "grain" | "vignette">>,
) {
  const ph = t * opts.speed;
  const amt = opts.motionAmount;
  const dir = opts.motionReverse ? -1 : 1;
  void (ph * dir);

  const layers = blobs.map((blob) => {
    const x = blob.x + (Math.sin(ph * 0.55 + blob.p) - Math.sin(blob.p)) * opts.wave * amt;
    const y = blob.y + (Math.sin(ph * 0.43 + blob.p2) - Math.sin(blob.p2)) * opts.wave * amt;
    return `radial-gradient(circle at ${x}% ${y}%, ${blobStops(blob.hex, blob.outer)})`;
  });

  const vignetteStrength = Math.min(1, Math.max(0, opts.vignette / 100)) * 0.8;
  const vignette = `radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0) 52%, rgba(0, 0, 0, ${vignetteStrength}) 100%)`;

  el.style.backgroundColor = opts.backdrop;
  el.style.backgroundImage = [GRAIN_SVG, vignette, ...layers].join(", ");
  el.style.backgroundSize = "120px 120px, auto, auto, auto, auto, auto, auto";
  el.style.backgroundBlendMode = "overlay, normal, normal, normal, normal, normal, normal";
}

export type BloomHandle = { stop: () => void; refresh: () => void };

export function startBloomField(el: HTMLElement, options: BloomFieldOptions = {}): BloomHandle {
  const opts = {
    seed: options.seed ?? 174074637,
    speed: (options.speed ?? 100) / 100,
    motionAmount: (options.motionAmount ?? 40) / 100,
    motionReverse: options.motionReverse ?? false,
    wave: options.wave ?? 14,
    backdrop: options.backdrop ?? "#04110f",
    grain: options.grain ?? 70,
    vignette: options.vignette ?? 42,
  };

  const blobs = buildBlobs(opts.seed);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  paintBloomField(el, 0, blobs, opts);
  el.classList.add("bloom-field");

  if (reduce) {
    return { stop: () => undefined, refresh: () => paintBloomField(el, 0, blobs, opts) };
  }

  let raf = 0;
  let running = true;
  const t0 = performance.now();

  const tick = (now: number) => {
    if (!running) return;
    paintBloomField(el, (now - t0) / 1000, blobs, opts);
    raf = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else {
      running = true;
      raf = requestAnimationFrame(tick);
    }
  };

  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(tick);

  return {
    stop: () => {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    },
    refresh: () => paintBloomField(el, (performance.now() - t0) / 1000, blobs, opts),
  };
}
