import { useEffect, useRef } from "react";

type Vec3 = { x: number; y: number; z: number };

const NODE_COUNT = 68;
const LINK_DIST = 0.56;

function createFibonacciSphere(count: number): Vec3[] {
  const pts: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    pts.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius });
  }
  return pts;
}

export function CyberGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = createFibonacciSphere(NODE_COUNT);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rotY = 0;
    let rotX = 0.28;
    let targetRotX = 0.28;
    let velY = 0.0055;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pulse = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (p: Vec3, ry: number, rx: number, scale: number, cx: number, cy: number) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const fov = 2.8;
      const depth = fov / (fov - z2);
      return { x: cx + x1 * scale * depth, y: cy + y2 * scale * depth, z: z2, depth };
    };

    const drawRing = (
      tiltX: number,
      tiltZ: number,
      ringRadius: number,
      ry: number,
      color: string,
      cx: number,
      cy: number,
      scale: number,
      dashed = false,
    ) => {
      const segs = 72;
      ctx.beginPath();
      ctx.setLineDash(dashed ? [4, 5] : []);
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const bx = Math.cos(a) * ringRadius;
        const bz = Math.sin(a) * ringRadius;
        // Tilt ring
        const ry1 = -bz * Math.sin(tiltX);
        const rz1 = bz * Math.cos(tiltX);
        const rx2 = bx * Math.cos(tiltZ) - ry1 * Math.sin(tiltZ);
        const ry2 = bx * Math.sin(tiltZ) + ry1 * Math.cos(tiltZ);
        const pt = project({ x: rx2, y: ry2, z: rz1 }, ry, rotX * 0.6, scale, cx, cy);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const render = () => {
      raf = 0;
      if (!visible) return;
      const isLight = document.documentElement.dataset.theme === "light";
      const accentRGB = isLight ? "156, 87, 12" : "242, 180, 79";
      const liveRGB = isLight ? "15, 118, 93" : "62, 201, 167";

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.42;
      const cy = height * 0.5;
      const scale = Math.min(width * 0.3, height * 0.4) * (1 + pulse * 0.08);

      // Core holographic atmosphere glow
      const halo = ctx.createRadialGradient(cx, cy, scale * 0.05, cx, cy, scale * 1.45);
      halo.addColorStop(0, `rgba(${accentRGB}, ${isLight ? 0.16 : 0.22})`);
      halo.addColorStop(0.55, `rgba(${liveRGB}, ${isLight ? 0.06 : 0.09})`);
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Subtle wireframe rings
      drawRing(0.45, 0.3, 1.24, rotY * 0.8, `rgba(${accentRGB}, ${isLight ? 0.36 : 0.44})`, cx, cy, scale, false);
      drawRing(-0.62, -0.45, 1.42, -rotY * 0.55, `rgba(${liveRGB}, ${isLight ? 0.3 : 0.38})`, cx, cy, scale, true);

      // Shockwave ring on click/tap
      if (pulse > 0.01) {
        ctx.beginPath();
        ctx.arc(cx, cy, scale * (1.05 + (1 - pulse) * 0.85), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRGB}, ${pulse * 0.65})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Project sphere nodes
      const projected = points.map((p) => project(p, rotY, rotX, scale, cx, cy));

      // Draw neural links between nearby nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dz = a.z - b.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < LINK_DIST) {
            const pa = projected[i];
            const pb = projected[j];
            const depthAlpha = Math.max(0.03, ((pa.z + pb.z) * 0.5 + 1) * 0.5);
            const strength = (1 - dist / LINK_DIST) * depthAlpha * (isLight ? 0.38 : 0.46);
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.strokeStyle = (i + j) % 5 === 0
              ? `rgba(${liveRGB}, ${strength})`
              : `rgba(${accentRGB}, ${strength})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Sort back-to-front so foreground nodes glow on top
      const sorted = projected
        .map((pt, idx) => ({ pt, idx }))
        .sort((a, b) => a.pt.z - b.pt.z);

      for (const { pt, idx } of sorted) {
        const front = (pt.z + 1) * 0.5;
        const size = (1.35 + front * 2.4) * (idx % 9 === 0 ? 1.35 : 1);
        const rgb = idx % 4 === 0 ? liveRGB : accentRGB;
        const alpha = 0.2 + front * 0.78;
        if (front > 0.62 && idx % 6 === 0) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, size * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.18})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        if (!dragging) {
          rotY += velY;
          velY += (0.0055 - velY) * 0.03;
          rotX += (targetRotX - rotX) * 0.06;
        }
        if (pulse > 0.005) pulse *= 0.92;
        else pulse = 0;
        raf = window.requestAnimationFrame(render);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      pulse = 1;
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (dragging) {
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        lastX = event.clientX;
        lastY = event.clientY;
        rotY += dx * 0.012;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.01));
        velY = dx * 0.004;
      } else {
        const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        targetRotX = 0.25 + ny * 0.7;
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      dragging = false;
      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !raf && !reducedMotion) raf = window.requestAnimationFrame(render);
      },
      { threshold: 0.01 },
    );

    resize();
    render();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return <canvas ref={canvasRef} className="cyber-globe-canvas" aria-hidden="true" />;
}
