import React, { useEffect, useRef } from 'react';

const GREENS = ['#064E3B', '#047857', '#059669', '#10B981', '#34D399', '#6EE7B7'];
const SIZE = 260; // shapes are drawn on a small hidden square, then turned into dots

// Each service has its own shape. The squirrel comes from the logo file.
const draw = {
  assistant(c) {
    c.fillStyle = GREENS[4];
    c.beginPath(); c.roundRect(18, 28, 184, 122, 34); c.fill();
    c.beginPath(); c.moveTo(52, 140); c.lineTo(46, 186); c.lineTo(98, 146); c.fill();
    c.fillStyle = GREENS[1];
    c.beginPath(); c.roundRect(112, 128, 130, 82, 28); c.fill();
    c.beginPath(); c.moveTo(198, 200); c.lineTo(214, 236); c.lineTo(168, 206); c.fill();
    c.globalCompositeOperation = 'destination-out';
    [64, 110, 156].forEach((x) => { c.beginPath(); c.arc(x, 84, 11, 0, 7); c.fill(); });
    c.globalCompositeOperation = 'source-over';
  },
  private(c) {
    [22, 98, 174].forEach((y, i) => {
      c.fillStyle = GREENS[4 - (i % 2)];
      c.beginPath(); c.roundRect(20, y, 176, 62, 14); c.fill();
      c.globalCompositeOperation = 'destination-out';
      c.beginPath(); c.arc(50, y + 31, 9, 0, 7); c.arc(80, y + 31, 9, 0, 7); c.fill();
      c.globalCompositeOperation = 'source-over';
    });
    c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.roundRect(122, 74, 130, 150, 24); c.fill();
    c.globalCompositeOperation = 'source-over';
    c.strokeStyle = GREENS[1]; c.lineWidth = 16;
    c.beginPath(); c.arc(186, 126, 30, Math.PI, 0); c.lineTo(216, 146); c.moveTo(156, 126); c.lineTo(156, 146); c.stroke();
    c.fillStyle = GREENS[1];
    c.beginPath(); c.roundRect(134, 138, 104, 76, 16); c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.arc(186, 170, 11, 0, 7); c.fill(); c.fillRect(181, 172, 10, 24);
    c.globalCompositeOperation = 'source-over';
  },
  offline(c) {
    c.fillStyle = GREENS[1];
    c.beginPath(); c.roundRect(66, 8, 132, 244, 28); c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.roundRect(78, 30, 108, 194, 10); c.fill();
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = GREENS[5];
    c.beginPath(); c.roundRect(83, 35, 98, 184, 8); c.fill();
    c.strokeStyle = GREENS[0]; c.lineWidth = 18; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(106, 128); c.lineTo(126, 150); c.lineTo(160, 104); c.stroke();
  }
};

const picture = (src) => new Promise((resolve, reject) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = reject;
  image.src = src;
});

// Colours whatever is already drawn with a diagonal run of greens.
function tint(c) {
  const run = c.createLinearGradient(0, 0, SIZE, SIZE);
  run.addColorStop(0, GREENS[4]);
  run.addColorStop(0.55, GREENS[2]);
  run.addColorStop(1, GREENS[0]);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = run;
  c.fillRect(0, 0, SIZE, SIZE);
}

// A shape can be a name from the list above, 'squirrel', an <svg> icon, or 'text:' and a few letters.
async function painterFor(shape) {
  if (draw[shape]) return draw[shape];
  if (shape.startsWith('<svg')) {
    const svg = shape.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replaceAll('currentColor', '#047857').replace('width="24" height="24"', `width="${SIZE}" height="${SIZE}"`);
    const icon = await picture(`data:image/svg+xml,${encodeURIComponent(svg)}`);
    return (c) => { c.drawImage(icon, 0, 0, SIZE, SIZE); tint(c); };
  }
  if (shape.startsWith('text:')) {
    const letters = shape.slice(5);
    const font = (px) => `700 ${px}px "Bricolage Grotesque", sans-serif`;
    await document.fonts.load(font(100), letters);
    return (c) => {
      c.font = font(100);
      c.font = font(Math.min(230, (SIZE - 16) / c.measureText(letters).width * 100));
      const m = c.measureText(letters);
      c.fillText(letters, (SIZE - m.width) / 2, (SIZE + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      tint(c);
    };
  }
  const logo = await picture('/squirrel_logo.webp');
  // The file has empty space around the squirrel, so only the middle is used.
  return (c) => c.drawImage(logo, 103, 102, 308, 308, 0, 0, SIZE, SIZE);
}

function pixelsOf(paint) {
  const el = document.createElement('canvas');
  el.width = SIZE;
  el.height = SIZE;
  const c = el.getContext('2d', { willReadFrequently: true });
  paint(c);
  return c.getImageData(0, 0, SIZE, SIZE).data;
}

// Turns a picture into exactly `count` evenly spaced dots, in random order.
function dotsOf(data, count) {
  const solid = (x, y) => {
    const i = ((y | 0) * SIZE + (x | 0)) * 4;
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    return a > 120 && Math.max(r, g, b) - Math.min(r, g, b) > 34 ? 0.3 * r + 0.59 * g + 0.11 * b : -1;
  };
  let area = 0;
  for (let y = 0; y < SIZE; y += 2) for (let x = 0; x < SIZE; x += 2) if (solid(x, y) >= 0) area += 4;
  let step = Math.sqrt(area / count);
  let dots;
  // Widens the spacing until every dot fits, so none are dropped and no holes show.
  do {
    dots = [];
    let row = 0;
    for (let y = step / 2; y < SIZE; y += step, row++) {
      for (let x = row % 2 ? step : step / 2; x < SIZE; x += step) {
        const light = solid(x, y);
        if (light >= 0) dots.push({ x: x / SIZE, y: y / SIZE, tone: Math.min(5, Math.max(0, Math.floor((light - 45) / 28))) });
      }
    }
    if (dots.length > count) step *= 1.005;
  } while (dots.length > count);
  for (let i = dots.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [dots[i], dots[j]] = [dots[j], dots[i]];
  }
  const full = dots.length || 1;
  while (dots.length < count && dots.length) dots.push(dots[dots.length % full]);
  return { dots, radius: (step / SIZE) * 0.4 };
}

export default function DotFigure({ shape, label, className = '' }) {
  const canvasRef = useRef(null);
  const api = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = window.innerWidth < 768 ? 1500 : 2800;
    const shapes = {};
    const pointer = { x: -9999, y: -9999 };
    let parts = [];
    let target = null;
    let radius = 0;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let disposed = false;

    const place = (d) => {
      const s = Math.min(width, height) * 0.94;
      return [(width - s) / 2 + d.x * s, (height - s) / 2 + d.y * s, s];
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      const s = Math.min(width, height) * 0.94;
      GREENS.forEach((color, tone) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (const p of parts) {
          if (p.tone !== tone) continue;
          ctx.moveTo(p.x + radius * s, p.y);
          ctx.arc(p.x, p.y, radius * s, 0, 6.284);
        }
        ctx.fill();
      });
    };

    const tick = () => {
      frame = 0;
      if (!target || !visible) return;
      let moving = false;
      const reach = Math.min(width, height) * 0.17;
      radius += (target.radius - radius) * 0.12;
      parts.forEach((p, i) => {
        const [tx, ty] = place(target.dots[i]);
        p.vx = (p.vx + (tx - p.x) * p.pull) * 0.82;
        p.vy = (p.vy + (ty - p.y) * p.pull) * 0.82;
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < reach) {
          const push = (1 - dist / reach) * 5;
          p.vx += (dx / dist) * push;
          p.vy += (dy / dist) * push;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.04) moving = true;
      });
      paint();
      if (moving) wake(); // stops drawing once everything has settled
    };

    function wake() {
      if (!frame && !disposed) frame = requestAnimationFrame(tick);
    }

    const settle = () => {
      if (!target) return;
      radius = target.radius;
      parts.forEach((p, i) => { [p.x, p.y] = place(target.dots[i]); p.vx = p.vy = 0; });
      paint();
    };

    let wanted = null;
    const show = async (name) => {
      wanted = name;
      if (!shapes[name]) {
        try {
          shapes[name] = dotsOf(pixelsOf(await painterFor(name)), count);
        } catch {
          return; // keeps the current shape if a picture can't be loaded
        }
      }
      if (disposed || wanted !== name) return;
      const next = shapes[name];
      if (next === target || !next.dots.length) return;
      const first = !target;
      target = next;
      if (first) {
        radius = next.radius;
        parts = next.dots.map((d) => ({ x: Math.random() * width, y: Math.random() * height, vx: 0, vy: 0, tone: d.tone, pull: 0.012 + Math.random() * 0.022 }));
      }
      parts.forEach((p, i) => { p.tone = next.dots[i].tone; });
      if (still) settle();
      else wake();
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      if (!box.width || (box.width === width && box.height === height)) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 3);
      width = box.width;
      height = box.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      settle();
    };

    const move = (e) => {
      if (still) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      wake();
    };
    const leave = () => { pointer.x = pointer.y = -9999; };
    const burst = (e) => {
      if (still) return;
      const box = canvas.getBoundingClientRect();
      parts.forEach((p) => {
        const dx = p.x - (e.clientX - box.left);
        const dy = p.y - (e.clientY - box.top);
        const dist = Math.hypot(dx, dy) || 1;
        const kick = (0.5 + Math.random()) * 2600 / (dist + 60);
        p.vx += (dx / dist) * kick;
        p.vy += (dy / dist) * kick;
      });
      wake();
    };

    const sizeWatch = new ResizeObserver(resize);
    sizeWatch.observe(canvas);
    const viewWatch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !still) wake(); });
    viewWatch.observe(canvas);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);
    canvas.addEventListener('pointerdown', burst);

    resize();
    api.current = show;

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeWatch.disconnect();
      viewWatch.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointercancel', leave);
      canvas.removeEventListener('pointerdown', burst);
    };
  }, []);

  useEffect(() => {
    api.current?.(shape);
  }, [shape]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className={`block w-full touch-pan-y ${className}`} />;
}
