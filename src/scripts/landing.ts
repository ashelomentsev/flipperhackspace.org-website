const video = document.querySelector<HTMLVideoElement>('.landing video')!;
const canvas = document.querySelector<HTMLCanvasElement>('.landing canvas')!;
const ctx = canvas.getContext('2d')!;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Trace groups run inward from the edges like copper tracks on a PCB.
// Offset their endpoints to leave the centre clear on portrait screens.
function draw(time: number) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const unit = Math.min(w, h);
  const gap = Math.max(6, Math.round(unit / 85));
  const inset = Math.round(unit * .04);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = ctx.fillStyle = '#ff9027';

  for (let side = 0; side < 4; side++) {
    ctx.save();
    ctx.translate(side % 2 ? w : 0, side > 1 ? h : 0);
    ctx.scale(side % 2 ? -1 : 1, side > 1 ? -1 : 1);

    ctx.globalAlpha = .9;
    ctx.fillRect(inset, inset, gap * 2.5, 2);
    ctx.fillRect(inset, inset, 2, gap * 2.5);

    const long = side === 0 || side === 3;
    const bend = w * (long ? .115 : .055);
    const step = Math.min(gap * 5, .08 * w);
    for (let i = 0; i < (long ? 4 : 3); i++) {
      const y = Math.round(h * (long ? .22 : .31) + gap * i) + .5;
      const x = bend - gap * .4 * i;
      const end = x + step + w * [.065, .022, .048, .012][i];
      ctx.globalAlpha = .42;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x + step, y - step);
      ctx.lineTo(end, y - step);
      ctx.stroke();
      ctx.globalAlpha = .8;
      ctx.fillRect(end - 2, y - step - 2, 4, 4);

      const progress = (time / 4500 + .31 * i + .17 * side) % 1;
      if (progress < .5) {
        const px = end * progress * 2;
        const py = y - Math.max(0, Math.min(step, px - x));
        ctx.globalAlpha = Math.sin(progress * 2 * Math.PI);
        ctx.fillRect(px - 2, py - 2, 4, 4);
      }
    }
    ctx.restore();
  }
}

function resize() {
  const ratio = Math.min(2, devicePixelRatio);
  canvas.width = Math.round(canvas.clientWidth * ratio);
  canvas.height = Math.round(canvas.clientHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  draw(0);
}

let timer: number | undefined;
function syncPlayback() {
  clearInterval(timer);
  if (document.hidden || reducedMotion.matches) {
    video.pause();
    draw(0);
    return;
  }
  video.muted = true;
  // With autoplay blocked the poster stays in place.
  video.play().catch(() => {});
  timer = window.setInterval(() => draw(performance.now()), 1000 / 24);
}

new ResizeObserver(resize).observe(canvas);
reducedMotion.addEventListener('change', () => {
  // Re-evaluate the source media queries if the page opened in reduced motion.
  if (!reducedMotion.matches && !video.currentSrc) video.load();
  syncPlayback();
});
document.addEventListener('visibilitychange', syncPlayback);
syncPlayback();
