"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { allSkills } from "@/lib/skills-data";

const examples = [
  { project: "Care For Kids", stack: ["React", "Next.js", "TypeScript", "Vite", "MUI", "Tailwind CSS", "SQL Server", ".NET / ASP.NET Core"] },
  { project: "Havago", stack: ["Expo", "TanStack Query", "Zod", "React Hook Form"] },
  { project: "Sitesmart Technology", stack: ["Node.js", "MongoDB"] },
  { project: "Japan Banking", stack: ["Jest", "MySQL"] },
  { project: "AZGO", stack: ["Laravel", "Redux Saga", "Webpack", "Sass"] },
  { project: "TWSS", stack: ["Terraform", "AWS", "Django REST Framework"] },
  { project: "Module App Chat", stack: ["Ant Design"] },
];

type Point = { x: number; y: number; z: number };

// Equal-area bands and the golden angle cover both poles without a visible seam.
function sphere(count: number): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - 2 * (i + 0.5) / count;
    const r = Math.sqrt(1 - y * y);
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    return { x: r * Math.cos(angle), y, z: r * Math.sin(angle) };
  });
}

const nodes = sphere(allSkills.length);
const dots = sphere(1400);
const edges = nodes.flatMap((a, i) => nodes.flatMap((b, j) =>
  i < j && Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 0.76 ? [[i, j]] : []
));

export default function SkillsGlobe() {
  const surface = useRef<HTMLDivElement>(null);
  const [selected, select] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const skill = selected === null ? null : allSkills[selected];
  const example = skill && examples.find(item => item.stack.includes(skill.name));

  useEffect(() => {
    const host = surface.current!;
    const canvas = host.querySelector("canvas")!;
    const ctx = canvas.getContext("2d")!;
    const icons = host.querySelectorAll("button");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const vertices = [...nodes, ...dots].map(point => ({ ...point }));
    let rotation = 0;
    let elapsed = 0;
    let previous = 0;
    let frame = 0;
    let visible = false;
    let drag: { x: number; y: number; moved: boolean } | null = null;

    // Rotate in screen space so a horizontal drag still reveals the far side at either pole.
    function rotate(yaw: number, pitch: number) {
      const cos = Math.cos(yaw), sin = Math.sin(yaw);
      const tilt = Math.sin(pitch), rise = Math.cos(pitch);
      for (const p of vertices) {
        const depth = p.z * cos - p.x * sin;
        p.x = p.x * cos + p.z * sin;
        p.z = depth * rise + p.y * tilt;
        p.y = p.y * rise - depth * tilt;
      }
    }
    rotate(-2.36, 0.35);

    function draw() {
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, 360, 360);
      ctx.fillStyle = "#818cf8";
      ctx.globalAlpha = 0.52;
      ctx.beginPath();
      for (let i = nodes.length; i < vertices.length; i++) {
        const { x, y, z } = vertices[i];
        if (z > 0) ctx.rect(180 + 152 * x, 180 + 152 * y, 1.3, 1.3);
      }
      ctx.fill();

      const projected = vertices.slice(0, nodes.length).map(({ x, y, z }) => ({
        x: 180 + 152 * x, y: 180 + 152 * y, z,
      }));
      const active = host.dataset.selected;
      edges.forEach(([i, j], index) => {
        const a = projected[i], b = projected[j];
        if (a.z < 0 || b.z < 0) return;
        const fade = Math.min(1, Math.min(a.z, b.z) * 5);
        const lit = active === String(i) || active === String(j);
        ctx.globalAlpha = fade * (lit ? 0.95 : 0.25 + 0.24 * Math.min(a.z, b.z));
        ctx.strokeStyle = "#818cf8";
        ctx.lineWidth = lit ? 1.8 : 0.9;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        if (!reduced.matches && (lit || (!active && index % 4 === 0))) {
          const t = (elapsed / 2200 + index * 0.37) % 1;
          ctx.globalAlpha = fade;
          ctx.shadowColor = "#6366f1";
          ctx.shadowBlur = 9;
          ctx.beginPath();
          ctx.arc(a.x + t * (b.x - a.x), a.y + t * (b.y - a.y), 2, 0, 2 * Math.PI);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      projected.forEach(({ x, y, z }, i) => {
        const icon = icons[i];
        const depth = Math.max(0, z);
        icon.style.transform = `translate(-50%,-50%) scale(${0.52 + depth * 0.58})`;
        icon.style.left = x / 3.6 + "%";
        icon.style.top = y / 3.6 + "%";
        icon.style.zIndex = String(Math.round(100 + z * 100));
        icon.style.opacity = String(z < 0 ? 0.08 : Math.min(1, 0.08 + depth * 3.6));
        icon.style.pointerEvents = z < 0 ? "none" : "auto";
        icon.tabIndex = z < 0 ? -1 : 0;
      });
    }

    function tick(time: number) {
      if (time - previous >= 32) {
        const delta = previous ? Math.min(60, time - previous) : 0;
        previous = time;
        elapsed += delta;
        if (!host.dataset.selected && !drag) {
          rotation += delta * 0.0003;
          rotate(delta * 0.0003, delta * 0.00014 * Math.cos(rotation * 0.7));
        }
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      draw();
      if (visible && !reduced.matches && !host.dataset.paused) frame = requestAnimationFrame(tick);
    }
    const changes = new MutationObserver(sync);
    changes.observe(host, { attributes: true, attributeFilter: ["data-paused", "data-selected"] });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(host);
    reduced.addEventListener("change", sync);
    host.onpointerdown = event => {
      if (!event.isPrimary) return;
      drag = { x: event.clientX, y: event.clientY, moved: false };
      (event.target as Element).setPointerCapture(event.pointerId);
    };
    host.onpointermove = event => {
      if (!drag) {
        if (event.pointerType === "mouse") {
          const icon = (event.target as Element).closest("button");
          select(icon ? Number(icon.dataset.index) : null);
        }
        return;
      }
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!dx && !dy) return;
      select(null);
      rotate(dx * 0.012, -dy * 0.012);
      drag = { x: event.clientX, y: event.clientY, moved: true };
      draw();
    };
    host.onpointerup = event => {
      if (!drag?.moved) {
        const icon = (event.target as Element).closest("button");
        select(icon ? Number(icon.dataset.index) : null);
      }
    };
    host.onlostpointercapture = () => { drag = null; };
    sync();
    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      host.onpointerdown = host.onpointermove = host.onpointerup = host.onlostpointercapture = null;
    };
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[360px] md:col-start-1 md:row-start-2 md:ml-0">
      <div ref={surface} data-selected={selected ?? undefined} data-paused={paused || undefined}
        onPointerLeave={event => { if (event.pointerType === "mouse") select(null); }}
        onKeyDown={event => { if (event.key === "Escape") select(null); }}
        className="relative isolate aspect-square cursor-grab touch-pan-y select-none active:cursor-grabbing">
        <div className="absolute inset-[8%] rounded-full bg-radial-[at_35%_28%] from-white via-indigo-50/80 to-indigo-200/70 shadow-[0_12px_36px_#6366f123] dark:from-indigo-950 dark:via-slate-900 dark:to-indigo-900" />
        <canvas width={720} height={720} className="absolute inset-0 size-full" aria-hidden="true" />
        {allSkills.map(({ name, color, icon: Icon }, i) => (
          <button type="button" key={name} data-index={i} aria-label={name}
            onFocus={() => select(i)} onBlur={() => select(null)}
            className="absolute top-1/2 left-1/2 grid aspect-square w-[13%] cursor-pointer place-items-center rounded-full border border-indigo-100 bg-white opacity-0 shadow-sm"
            style={{ color, outline: selected === i ? "2px solid #818cf8" : undefined }}>
            <Icon className="pointer-events-none size-[59%]" />
          </button>
        ))}
      </div>
      <figcaption className="flex min-h-14 items-center justify-between gap-2 text-sm">
        <div aria-live="polite">
          <strong className="font-semibold">{skill?.name ?? "Tech stack"}</strong>
          <p className="text-muted-foreground">{example?.project ?? (skill ? "Technical skills" : "Drag to rotate · Explore the icons")}</p>
        </div>
        <button type="button" aria-label={paused ? "Resume rotation" : "Pause rotation"}
          onClick={() => setPaused(!paused)} className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border hover:text-primary motion-reduce:hidden">
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </figcaption>
    </figure>
  );
}
