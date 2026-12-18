// When any of these match, the hero is a still photo instead of the 3D scroll scene.
// They must match the media query in app/globals.css exactly.
export const HERO_GATES = [
  "(max-width: 720px)",
  "(orientation: portrait) and (max-width: 1024px)",
  "(orientation: portrait) and (pointer: coarse)",
  "(orientation: landscape) and (pointer: coarse) and (max-height: 560px)",
  "(prefers-reduced-motion: reduce)",
] as const;

export const isStaticHero = () => HERO_GATES.some((q) => window.matchMedia(q).matches);

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const smoothstep = (p: number, e0: number, e1: number) => {
  const t = clamp((p - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** 0 at the top of the pinned hero, 1 when it is fully scrolled through. */
export function heroProgress(hero: HTMLElement) {
  const range = hero.offsetHeight - window.innerHeight;
  return range > 0 ? clamp(-hero.getBoundingClientRect().top / range, 0, 1) : 0;
}

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}
