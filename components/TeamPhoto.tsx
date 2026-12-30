"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset, cx } from "@/lib/utils";

/**
 * TEAM PHOTO — "Liquid colour reveal"
 * -----------------------------------
 * Two layers in exactly the same box:
 *   bottom: the full-colour, background-free cut-out (<img>)
 *   top:    the same photo in black and white, drawn on a <canvas>
 * Moving a mouse over the photo erases the black-and-white layer in soft,
 * ink-like blobs that spread, merge and fade back. Clicking (or tapping, or
 * pressing Enter/Space) floods the whole photo with colour from that point,
 * and it stays in colour. Each photo keeps its own state.
 *
 * How the "liquid" look works: blobs are added to a small grid of numbers
 * (a "field"); the field gently diffuses (spreads) and fades every frame; a
 * slowly moving noise pattern wobbles the edge; and the field is thresholded
 * with a soft ramp, which makes nearby blobs merge like drops of ink. The
 * small grid is scaled up smoothly, which feathers the edges.
 *
 * No animation libraries. Reduced motion: no hover effect, and activating the
 * photo simply switches it to colour.
 */

type Props = {
  src: string;
  width: number;
  height: number;
  name: string;
  title: string;
  /** Box shape reserved for every photo, so all photos share one scale. Width / height. */
  frame?: number;
  className?: string;
  priority?: boolean;
};

const CELL = 5; // device pixels per field cell (smaller = finer, slower)

export function TeamPhoto({ src, width, height, name, title, frame = 4 / 5, className, priority = false }: Props) {
  const [revealed, setRevealed] = useState(false);
  const [ready, setReady] = useState(false); // canvas has taken over from the CSS grayscale image

  const btnRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Everything the animation loop needs, kept outside React state for speed.
  const s = useRef({
    ctx: null as CanvasRenderingContext2D | null,
    gray: null as HTMLCanvasElement | null,
    mask: null as HTMLCanvasElement | null,
    maskCtx: null as CanvasRenderingContext2D | null,
    maskData: null as ImageData | null,
    field: new Float32Array(0),
    tmp: new Float32Array(0),
    fw: 0,
    fh: 0,
    cw: 0,
    ch: 0,
    raf: 0,
    hovering: false,
    px: -1,
    py: -1,
    lastX: -1,
    lastY: -1,
    linger: 0,
    flood: null as null | { x: number; y: number; t0: number; max: number },
    done: false,
    reduce: false,
    seed: Math.random() * 100,
  });

  /* ---------- drawing ---------- */

  const draw = useCallback((t: number) => {
    const st = s.current;
    const { ctx, gray, mask, maskCtx, maskData, field, fw, fh, cw, ch } = st;
    if (!ctx || !gray || !mask || !maskCtx || !maskData) return;
    const data = maskData.data;
    const time = t / 1000 + st.seed;
    for (let y = 0; y < fh; y++) {
      for (let x = 0; x < fw; x++) {
        const i = y * fw + x;
        // slowly drifting organic noise (−1…1) that wobbles the ink edge
        const n =
          Math.sin(x * 0.21 + time * 0.9) * Math.sin(y * 0.17 - time * 0.7) * 0.6 +
          Math.sin((x + y) * 0.11 + time * 1.3) * 0.4;
        const v = field[i] + n * 0.11;
        // soft threshold → merging, gooey edge with a feathered rim
        let a = (v - 0.3) / 0.32;
        a = a <= 0 ? 0 : a >= 1 ? 1 : a * a * (3 - 2 * a);
        data[i * 4 + 3] = a * 255;
      }
    }
    maskCtx.putImageData(maskData, 0, 0);
    ctx.globalCompositeOperation = "copy";
    ctx.drawImage(gray, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(mask, 0, 0, fw, fh, 0, 0, cw, ch);
    ctx.globalCompositeOperation = "source-over";
  }, []);

  /** Adds a soft round drop of "ink" to the field. */
  const stamp = (cx0: number, cy0: number, radius: number, amount: number) => {
    const { field, fw, fh } = s.current;
    const r2 = radius * radius;
    const x0 = Math.max(0, Math.floor(cx0 - radius * 2));
    const x1 = Math.min(fw - 1, Math.ceil(cx0 + radius * 2));
    const y0 = Math.max(0, Math.floor(cy0 - radius * 2));
    const y1 = Math.min(fh - 1, Math.ceil(cy0 + radius * 2));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = x - cx0;
        const dy = y - cy0;
        const g = Math.exp(-(dx * dx + dy * dy) / (2 * r2 * 0.36));
        const i = y * fw + x;
        field[i] = Math.min(1.35, field[i] + g * amount);
      }
    }
  };

  const tick = useCallback(
    (t: number) => {
      const st = s.current;
      const { field, tmp, fw, fh } = st;
      const base = Math.min(fw, fh);

      if (st.flood) {
        // Click: an expanding flood of colour from the click point
        const k = Math.min(1, (t - st.flood.t0) / 1150);
        const e = 1 - Math.pow(1 - k, 3);
        const R = e * st.flood.max;
        const soft = base * 0.18;
        for (let y = 0; y < fh; y++) {
          for (let x = 0; x < fw; x++) {
            const d = Math.hypot(x - st.flood.x, y - st.flood.y);
            const wob = Math.sin(Math.atan2(y - st.flood.y, x - st.flood.x) * 5 + t / 260) * base * 0.05;
            const v = (R + wob - d) / soft;
            if (v > 0) {
              const i = y * fw + x;
              field[i] = Math.max(field[i], Math.min(1.35, v));
            }
          }
        }
        if (k >= 1) {
          st.done = true;
          st.flood = null;
          field.fill(1.35);
          draw(t);
          setRevealed(true);
          st.raf = 0;
          return;
        }
      } else if (st.hovering && st.px >= 0) {
        // Hover: drops of ink along the pointer's path, growing while it lingers
        st.linger = Math.min(1, st.linger + 0.012);
        const radius = base * (0.13 + st.linger * 0.07);
        if (st.lastX < 0) {
          st.lastX = st.px;
          st.lastY = st.py;
        }
        const dist = Math.hypot(st.px - st.lastX, st.py - st.lastY);
        const steps = Math.max(1, Math.ceil(dist / (radius * 0.35)));
        for (let k = 1; dist > 0.4 && k <= steps; k++) {
          stamp(st.lastX + ((st.px - st.lastX) * k) / steps, st.lastY + ((st.py - st.lastY) * k) / steps, radius, 0.5 / Math.sqrt(steps));
        }
        stamp(st.px, st.py, radius * 0.85, 0.07); // slow bloom while still
        st.lastX = st.px;
        st.lastY = st.py;
      }

      // Diffuse (ink spreading) and fade (return to black and white)
      const fade = st.flood ? 1 : st.hovering ? 0.985 : 0.94;
      for (let y = 0; y < fh; y++) {
        for (let x = 0; x < fw; x++) {
          const i = y * fw + x;
          const l = x > 0 ? field[i - 1] : field[i];
          const r = x < fw - 1 ? field[i + 1] : field[i];
          const u = y > 0 ? field[i - fw] : field[i];
          const d = y < fh - 1 ? field[i + fw] : field[i];
          tmp[i] = (field[i] * 0.8 + (l + r + u + d) * 0.05) * fade;
        }
      }
      field.set(tmp);

      draw(t);

      // Stop the loop once everything has faded back
      let max = 0;
      for (let i = 0; i < field.length; i += 7) if (field[i] > max) max = field[i];
      if (!st.hovering && !st.flood && max < 0.02) {
        field.fill(0);
        draw(t);
        st.raf = 0;
        return;
      }
      st.raf = requestAnimationFrame(tick);
    },
    [draw],
  );

  const start = useCallback(() => {
    const st = s.current;
    if (!st.raf && st.ctx) st.raf = requestAnimationFrame(tick);
  }, [tick]);

  /* ---------- set-up: build the black-and-white layer ---------- */

  const setup = useCallback(() => {
    const st = s.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const btn = btnRef.current;
    if (!img || !canvas || !btn || st.done || !img.naturalWidth) return;
    const rect = btn.getBoundingClientRect();
    if (rect.width < 2) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cw = Math.round(rect.width * dpr);
    const ch = Math.round(rect.height * dpr);
    try {
      const gray = document.createElement("canvas");
      gray.width = cw;
      gray.height = ch;
      const g = gray.getContext("2d", { willReadFrequently: true });
      if (!g) return;
      g.drawImage(img, 0, 0, cw, ch);
      const px = g.getImageData(0, 0, cw, ch);
      const d = px.data;
      for (let i = 0; i < d.length; i += 4) {
        const l = d[i] * 0.2126 + d[i + 1] * 0.7152 + d[i + 2] * 0.0722;
        d[i] = d[i + 1] = d[i + 2] = l;
      }
      g.putImageData(px, 0, 0);

      const fw = Math.ceil(cw / CELL);
      const fh = Math.ceil(ch / CELL);
      const mask = document.createElement("canvas");
      mask.width = fw;
      mask.height = fh;
      const maskCtx = mask.getContext("2d");
      if (!maskCtx) return;
      const maskData = maskCtx.createImageData(fw, fh);

      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      Object.assign(st, {
        ctx, gray, mask, maskCtx, maskData, cw, ch, fw, fh,
        field: new Float32Array(fw * fh),
        tmp: new Float32Array(fw * fh),
      });
      ctx.drawImage(gray, 0, 0);
      setReady(true);
    } catch {
      // Canvas unavailable: the CSS black-and-white image stays as the fallback.
    }
  }, []);

  useEffect(() => {
    const st = s.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    st.reduce = mq.matches;
    const onMq = () => (st.reduce = mq.matches);
    mq.addEventListener?.("change", onMq);

    const img = imgRef.current;
    if (img) {
      if (img.complete && img.naturalWidth) setup();
      else img.addEventListener("load", setup, { once: true });
    }
    // Rebuild when the photo's size changes (rotation, window resize)
    let to = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(to);
      to = window.setTimeout(setup, 120);
    });
    if (btnRef.current) ro.observe(btnRef.current);
    return () => {
      mq.removeEventListener?.("change", onMq);
      ro.disconnect();
      window.clearTimeout(to);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [setup]);

  /* ---------- interaction ---------- */

  const toField = (clientX: number, clientY: number) => {
    const st = s.current;
    const rect = btnRef.current!.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * st.fw,
      y: ((clientY - rect.top) / rect.height) * st.fh,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const st = s.current;
    if (e.pointerType === "touch" || st.done || st.flood || st.reduce || !st.ctx) return;
    const p = toField(e.clientX, e.clientY);
    st.px = p.x;
    st.py = p.y;
    if (!st.hovering) {
      st.hovering = true;
      st.lastX = -1;
      st.linger = 0;
    }
    start();
  };

  const onPointerLeave = () => {
    const st = s.current;
    st.hovering = false;
    st.px = st.py = st.lastX = st.lastY = -1;
  };

  const onClick = (e: React.MouseEvent) => {
    const st = s.current;
    if (st.done || st.flood) return; // already in colour: clicking again does nothing
    if (st.reduce || !st.ctx) {
      st.done = true;
      setRevealed(true);
      return;
    }
    // keyboard activation has no pointer position: start from the centre
    const fromKeyboard = e.detail === 0;
    const p = fromKeyboard ? { x: st.fw / 2, y: st.fh / 2 } : toField(e.clientX, e.clientY);
    const corners = [
      [0, 0],
      [st.fw, 0],
      [0, st.fh],
      [st.fw, st.fh],
    ];
    const max = Math.max(...corners.map(([x, y]) => Math.hypot(x - p.x, y - p.y))) * 1.12;
    st.hovering = false;
    st.flood = { x: p.x, y: p.y, t0: performance.now(), max };
    start();
  };

  // Reserve the box: photo fits inside a shared frame, aligned to the bottom
  const ratio = width / height;
  const widthPct = Math.min(1, ratio / frame) * 100;
  const label = `Reveal color photo of ${name}, ${title}`;

  return (
    <div className={cx("relative flex w-full items-end justify-center", className)} style={{ aspectRatio: String(frame) }}>
      <button
        ref={btnRef}
        type="button"
        aria-pressed={revealed}
        aria-label={label}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerCancel={onPointerLeave}
        onClick={onClick}
        className={cx(
          "group/photo relative block touch-pan-y select-none [-webkit-tap-highlight-color:transparent]",
          revealed ? "cursor-default" : "cursor-pointer",
        )}
        style={{ width: `${widthPct}%`, aspectRatio: `${width} / ${height}` }}
      >
        {/* bottom layer: full colour */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={asset(src)}
          alt={`Portrait of ${name}`}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {/* top layer before the canvas is ready (and if canvas is unavailable): CSS black and white */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(src)}
          alt=""
          aria-hidden="true"
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={cx(
            "absolute inset-0 h-full w-full object-contain grayscale transition-opacity duration-500",
            ready || revealed ? "opacity-0" : "opacity-100",
          )}
        />
        {/* top layer: black and white, erased by the liquid mask */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cx(
            "pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300",
            revealed || !ready ? "opacity-0" : "opacity-100",
          )}
        />
      </button>
    </div>
  );
}
