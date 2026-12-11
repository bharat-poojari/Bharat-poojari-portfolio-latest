"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Scene = "network" | "flow" | "terrain" | "structured" | "converge";
type Particle = { x: number; y: number; vx: number; vy: number; phase: number };
type Ripple = { x: number; y: number; started: number };

const routeScene = (path: string): Scene => {
  if (path.startsWith("/contact")) return "converge";
  if (path.startsWith("/education") || path.startsWith("/about")) return "terrain";
  if (path.startsWith("/experience")) return "structured";
  if (path.startsWith("/projects")) return "flow";
  return "network";
};

const headingScene = (text: string, fallback: Scene): Scene => {
  const label = text.toLowerCase();
  if (/contact|next arc/.test(label)) return "converge";
  if (/education|training arc|achievement|learning outcome/.test(label)) return "terrain";
  if (/experience|internship|field arc|workflow|architecture/.test(label)) return "structured";
  if (/project|campaign|technology|skill|codex|relationship map/.test(label)) return "flow";
  if (/about|origin arc|solve problems|evolution/.test(label)) return "terrain";
  return fallback;
};

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-width: 640px)");
    const particles: Particle[] = [];
    const ripples: Ripple[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTime = 0;
    let scrollY = window.scrollY;
    let pointerX = -1000;
    let pointerY = -1000;
    let pointerActive = false;
    let light = document.documentElement.dataset.theme === "light";
    let scene = routeScene(pathname);
    let headings: HTMLElement[] = [];
    const currentScrollShift = () => Math.sin(scrollY * 0.001) * 7;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = mobile.matches
        ? Math.max(24, Math.min(48, Math.round((width * height) / 19000)))
        : Math.max(60, Math.min(180, Math.round((width * height) / 12500)));
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          phase: Math.random(),
        });
      }
      draw(performance.now(), true);
    };

    const updateScene = () => {
      let closest: HTMLElement | undefined;
      let distance = Infinity;
      const middle = height * 0.48;
      for (const heading of headings) {
        const bounds = heading.getBoundingClientRect();
        if (bounds.bottom <= 80 || bounds.top >= height - 40) continue;
        const nextDistance = Math.abs((bounds.top + bounds.bottom) / 2 - middle);
        if (nextDistance < distance) {
          distance = nextDistance;
          closest = heading;
        }
      }
      scene = closest ? headingScene(closest.textContent ?? "", routeScene(pathname)) : routeScene(pathname);
    };

    const draw = (time: number, staticFrame = false) => {
      if (!width || !height) return;
      const elapsed = previousTime ? Math.min((time - previousTime) / 16.67, 2) : 1;
      previousTime = time;
      const base = light ? 20 : 100;
      const line = light ? 120 : 150;
      const active = light ? 24 : 245;
      const scrollShift = currentScrollShift();
      const density = scene === "converge" ? 0.72 : scene === "terrain" ? 0.82 : scene === "structured" ? 0.94 : 1;
      const count = Math.max(1, Math.round(particles.length * density));

      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(0, scrollShift);

      if (scene === "terrain") {
        context.lineWidth = 0.7;
        context.strokeStyle = `rgba(${base},${base},${base},${light ? 0.085 : 0.12})`;
        for (let row = 0; row < 7; row++) {
          context.beginPath();
          for (let x = -20; x <= width + 20; x += 32) {
            const y = height * (0.18 + row * 0.12)
              + Math.sin(x * 0.006 + time * 0.00012 + row) * (18 + row * 2)
              + Math.cos(x * 0.0025 - row) * 14;
            if (x === -20) context.moveTo(x, y);
            else context.lineTo(x, y);
          }
          context.stroke();
        }
      }

      if (scene === "flow" || scene === "structured") {
        const step = mobile.matches ? 72 : 92;
        context.lineWidth = 0.55;
        context.strokeStyle = `rgba(${base},${base},${base},${light ? 0.045 : 0.07})`;
        for (let x = 0; x < width; x += step) {
          context.beginPath();
          context.moveTo(x, 0);
          context.lineTo(x, height);
          context.stroke();
        }
        for (let y = 0; y < height; y += step) {
          context.beginPath();
          context.moveTo(0, y);
          context.lineTo(width, y);
          context.stroke();
        }
      }

      for (let i = 0; i < count; i++) {
        const particle = particles[i];
        if (!staticFrame) {
          particle.x += particle.vx * elapsed;
          particle.y += particle.vy * elapsed;
          if (pointerActive) {
            const dx = particle.x - pointerX;
            const dy = particle.y - pointerY;
            const distanceToPointer = Math.hypot(dx, dy);
            if (distanceToPointer < 150 && distanceToPointer > 0) {
              const force = (1 - distanceToPointer / 150) * 0.018 * elapsed;
              particle.vx += (dx / distanceToPointer) * force;
              particle.vy += (dy / distanceToPointer) * force;
            }
          }
          particle.vx *= 0.999;
          particle.vy *= 0.999;
          if (particle.x < -8) particle.x = width + 8;
          if (particle.x > width + 8) particle.x = -8;
          if (particle.y < -8) particle.y = height + 8;
          if (particle.y > height + 8) particle.y = -8;
          if (scene === "converge") {
            particle.x += (width / 2 - particle.x) * 0.00012 * elapsed;
            particle.y += (height / 2 - particle.y) * 0.00012 * elapsed;
          }
        }

        const linkDistance = mobile.matches ? 92 : scene === "structured" ? 145 : 126;
        for (let j = i + 1; j < count; j++) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= linkDistance) continue;

          const cursorNear = pointerActive && Math.hypot((particle.x + other.x) / 2 - pointerX, (particle.y + other.y) / 2 - pointerY) < 125;
          const opacity = (1 - distance / linkDistance) * (cursorNear ? 0.3 : 0.13);
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(${cursorNear ? active : line},${cursorNear ? active : line},${cursorNear ? active : line},${opacity})`;
          context.lineWidth = cursorNear ? 0.9 : 0.55;
          context.stroke();

          if (i % 13 === 0 && !staticFrame) {
            const progress = (particle.phase + time * 0.000055) % 1;
            context.beginPath();
            context.arc(particle.x + dx * -progress, particle.y + dy * -progress, 1.1, 0, Math.PI * 2);
            context.fillStyle = `rgba(${active},${active},${active},${light ? 0.42 : 0.5})`;
            context.fill();
          }
        }

        const convergence = scene === "converge" ? Math.max(0.35, 1 - Math.hypot(particle.x - width / 2, particle.y - height / 2) / Math.hypot(width, height)) : 1;
        context.beginPath();
        context.arc(particle.x, particle.y, i % 11 === 0 ? 1.65 : 1.1, 0, Math.PI * 2);
        context.fillStyle = `rgba(${base},${base},${base},${(light ? 0.43 : 0.48) * convergence})`;
        context.fill();
      }

      if (pointerActive) {
        for (const particle of particles.slice(0, count)) {
          const distance = Math.hypot(particle.x - pointerX, particle.y - pointerY);
          if (distance < 125) {
            context.beginPath();
            context.moveTo(pointerX, pointerY);
            context.lineTo(particle.x, particle.y);
            context.strokeStyle = `rgba(${active},${active},${active},${(1 - distance / 125) * 0.13})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const age = (time - ripples[i].started) / 1100;
        if (age >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        context.beginPath();
        context.arc(ripples[i].x, ripples[i].y, age * 190, 0, Math.PI * 2);
        context.strokeStyle = `rgba(${active},${active},${active},${(1 - age) * 0.2})`;
        context.lineWidth = 1;
        context.stroke();
      }
      context.restore();

      if (!staticFrame && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY - currentScrollShift();
      pointerActive = true;
    };
    const onPointerLeave = () => { pointerActive = false; };
    const onClick = (event: MouseEvent) => {
      if (reducedMotion.matches) return;
      ripples.push({ x: event.clientX, y: event.clientY - currentScrollShift(), started: performance.now() });
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      updateScene();
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else if (!reducedMotion.matches) {
        previousTime = 0;
        frame = requestAnimationFrame(draw);
      }
    };
    const onMotionChange = () => {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if (reducedMotion.matches) draw(performance.now(), true);
      else if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    const themeObserver = new MutationObserver(() => {
      light = document.documentElement.dataset.theme === "light";
      if (reducedMotion.matches) draw(performance.now(), true);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    headings = Array.from(document.querySelectorAll<HTMLElement>("main h1, main h2, main h3"));
    updateScene();
    resize();
    addEventListener("resize", resize, { passive: true });
    addEventListener("pointermove", onPointerMove, { passive: true });
    addEventListener("pointerleave", onPointerLeave);
    addEventListener("click", onClick);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotionChange);

    if (!reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onPointerMove);
      removeEventListener("pointerleave", onPointerLeave);
      removeEventListener("click", onClick);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotionChange);
      themeObserver.disconnect();
    };
  }, [pathname]);

  return <canvas ref={canvasRef} aria-hidden="true" className="ambient-canvas" />;
}
