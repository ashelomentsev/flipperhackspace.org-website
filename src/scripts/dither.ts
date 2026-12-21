/**
 * Bayer-dithered field standing in for an image we do not have — the missing
 * photo plates in section 01, and the ground the building scan streams in over.
 *
 * Importing this module registers the theme watcher and paints every
 * `canvas.dither` on the page, EXCEPT those marked `data-defer`. Those are the
 * importer's to paint (call `paintDither`) whenever they first become visible:
 * a wide canvas costs tens of milliseconds of main thread, which is not worth
 * spending on load for something behind a closed panel. Once painted, a
 * deferred canvas follows the theme like any other.
 */

const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];

function field(u: number, v: number, seed: number) {
  const a = Math.sin((u * 3.1 + seed) * 2.3) * Math.cos((v * 2.7 - seed) * 1.9);
  const r = Math.sqrt((u - 0.5 - seed * 0.07) * (u - 0.5) + (v - 0.45) * (v - 0.45));
  const g = 1 - v * 0.95 - u * 0.18;
  return Math.max(0, Math.min(1, g * 0.72 + a * 0.16 + (1 - r * 1.5) * 0.28));
}

export function paintDither(cv: HTMLCanvasElement) {
  const seed = parseFloat(cv.dataset.seed || '1');
  const ratio = parseFloat(cv.dataset.ratio || '0.8');
  /* Source width in dots. The plates are ~300 CSS px wide, so 170 gives a
     visible grain; a wider box must ask for more or the dots upscale into
     blocks. Cost scales with the square, hence `data-defer`. */
  const W = parseInt(cv.dataset.w || '170', 10);
  const H = Math.round(W / ratio);
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = getComputedStyle(cv).color;
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      if (field(i / W, j / H, seed) * 16 < BAYER[j % 4][i % 4] + 0.5) ctx.fillRect(i, j, 1, 1);
    }
  }
  cv.dataset.painted = '';
}

/** Repaint what has already been painted, so the dots follow --ink. */
function repaint() {
  document.querySelectorAll<HTMLCanvasElement>('canvas.dither[data-painted]').forEach(paintDither);
}

document.querySelectorAll<HTMLCanvasElement>('canvas.dither:not([data-defer])').forEach(paintDither);
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', repaint);
new MutationObserver(repaint).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});
