
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Scene = "network" | "flow" | "terrain" | "structured" | "converge";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
};

type Ripple = {
  x: number;
  y: number;
  started: number;
};

type SceneConfig = {
  density: number;
  amplitude: number;
  linkDistance: number;
  convergence: number;
};

const CONFIG: Record<Scene, SceneConfig> = {
  network: {
    density: 1,
    amplitude: 1,
    linkDistance: 130,
    convergence: 0,
  },
  flow: {
    density: 1,
    amplitude: 1.2,
    linkDistance: 145,
    convergence: 0,
  },
  terrain: {
    density: 0.88,
    amplitude: 1.5,
    linkDistance: 118,
    convergence: 0,
  },
  structured: {
    density: 0.95,
    amplitude: 0.55,
    linkDistance: 150,
    convergence: 0,
  },
  converge: {
    density: 0.78,
    amplitude: 0.8,
    linkDistance: 125,
    convergence: 0.75,
  },
};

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
    const context = canvas?.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });

    if (!canvas || !context) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-width: 640px)");

    const particles: Particle[] = [];
    const ripples: Ripple[] = [];

    let width = 0;
    let height = 0;
    let frame = 0;
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;
    let previousTime = 0;

    let scrollY = window.scrollY;
    let pointerX = -1000;
    let pointerY = -1000;
    let targetX = -1000;
    let targetY = -1000;
    let pointerActive = false;

    let light = document.documentElement.dataset.theme === "light";

    let scene = routeScene(pathname);
    let headings: HTMLElement[] = [];

    let currentConfig = { ...CONFIG[scene] };

    const accent = "139,92,246";

    const getTheme = () => {
      light = document.documentElement.dataset.theme === "light";
    };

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
        ? Math.max(26, Math.min(48, Math.round((width * height) / 18000)))
        : Math.max(65, Math.min(150, Math.round((width * height) / 11500)));

      particles.length = 0;

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
          radius: 0.8 + Math.random() * 0.8,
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

        const nextDistance = Math.abs(
          (bounds.top + bounds.bottom) / 2 - middle
        );

        if (nextDistance < distance) {
          distance = nextDistance;
          closest = heading;
        }
      }

      scene = closest
        ? headingScene(closest.textContent ?? "", routeScene(pathname))
        : routeScene(pathname);
    };

    // Organic topographic background.
    const drawTopography = (time: number, amplitude: number) => {
      const step = mobile.matches ? 24 : 19;
      const rows = mobile.matches ? 5 : 7;

      const base = light ? 225 : 43;

      for (let band = 0; band < 3; band++) {
        const center = height * (0.23 + band * 0.29);

        for (let row = -rows; row <= rows; row++) {
          context.beginPath();

          for (let x = 0; x <= width + step; x += step) {
            const wave =
              Math.sin(x * 0.004 + time * 0.00016 + band * 1.8) *
                17 *
                amplitude +
              Math.cos(x * 0.009 - time * 0.00012 + row * 0.2) *
                8 *
                amplitude +
              Math.sin(time * 0.0002 + x * 0.002) * 6;

            const y =
              center +
              row * (mobile.matches ? 12 : 14) +
              wave;

            if (x === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          }

          const opacity =
            (1 - Math.abs(row) / (rows + 2)) *
            (light ? 0.075 : 0.12);

          context.strokeStyle = `rgba(${base},${base},${base},${opacity})`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      }

      // Subtle violet energy streams.
      for (let band = 0; band < 3; band++) {
        context.beginPath();

        for (let x = 0; x <= width + step; x += step) {
          const y =
            height * (0.25 + band * 0.28) +
            Math.sin(x * 0.005 + time * 0.00017 + band) *
              23 *
              amplitude;

          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }

        context.strokeStyle = `rgba(${accent},${light ? 0.045 : 0.075})`;
        context.lineWidth = 1;
        context.stroke();
      }
    };

    const draw = (time: number, staticFrame = false) => {
      if (!width || !height) return;

      const elapsed = previousTime
        ? Math.min((time - previousTime) / 16.67, 2)
        : 1;

      previousTime = time;

      const target = CONFIG[scene];

      // Smoothly interpolate between section scenes.
      for (const key of Object.keys(currentConfig) as (keyof SceneConfig)[]) {
        currentConfig[key] +=
          (target[key] - currentConfig[key]) * 0.035 * elapsed;
      }

      const line = light ? 205 : 65;
      const active = light ? 20 : 245;

      const scrollShift = Math.sin(scrollY * 0.0012) * 8;
      const parallax = Math.sin(scrollY * 0.0008) * 5;

      pointerX += (targetX - pointerX) * 0.13 * elapsed;
      pointerY += (targetY - pointerY) * 0.13 * elapsed;

      const count = Math.max(
        1,
        Math.round(particles.length * currentConfig.density)
      );

      context.clearRect(0, 0, width, height);

      context.save();
      context.translate(0, scrollShift);

      drawTopography(time + parallax * 100, currentConfig.amplitude);

      // Update particle positions.
      for (let i = 0; i < count; i++) {
        const p = particles[i];

        if (!staticFrame) {
          p.x += p.vx * elapsed;
          p.y += p.vy * elapsed;

          p.phase += 0.003 * elapsed;

          // Organic idle movement.
          p.vx += Math.sin(p.phase) * 0.0015 * elapsed;
          p.vy += Math.cos(p.phase * 0.8) * 0.0015 * elapsed;

          // Mouse attraction and repulsion field.
          if (pointerActive) {
            const dx = pointerX - p.x;
            const dy = pointerY - p.y;
            const distance = Math.hypot(dx, dy);

            if (distance < 180 && distance > 1) {
              const force = Math.pow(1 - distance / 180, 2) * 0.025;

              const direction = p.phase % 2 < 1 ? 1 : -0.55;

              p.vx += (dx / distance) * force * direction * elapsed;
              p.vy += (dy / distance) * force * direction * elapsed;
            }
          }

          // Gentle convergence in the contact scene.
          if (currentConfig.convergence > 0.02) {
            p.vx +=
              (width / 2 - p.x) *
              0.000035 *
              currentConfig.convergence *
              elapsed;

            p.vy +=
              (height / 2 - p.y) *
              0.000035 *
              currentConfig.convergence *
              elapsed;
          }

          // Velocity damping.
          p.vx *= Math.pow(0.994, elapsed);
          p.vy *= Math.pow(0.994, elapsed);

          // Prevent runaway velocity.
          const speed = Math.hypot(p.vx, p.vy);

          if (speed > 0.65) {
            p.vx = (p.vx / speed) * 0.65;
            p.vy = (p.vy / speed) * 0.65;
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
      }

      // Spatial grid: avoids comparing every particle with every other particle.
      const cellSize = mobile.matches ? 95 : 125;
      const grid = new Map<string, number[]>();

      for (let i = 0; i < count; i++) {
        const p = particles[i];

        const gx = Math.floor(p.x / cellSize);
        const gy = Math.floor(p.y / cellSize);

        const key = `${gx},${gy}`;

        if (!grid.has(key)) grid.set(key, []);

        grid.get(key)!.push(i);
      }

      const linkDistance = mobile.matches
        ? 95
        : currentConfig.linkDistance;

      const linkDistanceSquared = linkDistance * linkDistance;

      // Draw local network connections.
      for (let i = 0; i < count; i++) {
        const p = particles[i];

        const gx = Math.floor(p.x / cellSize);
        const gy = Math.floor(p.y / cellSize);

        for (let ox = -1; ox <= 1; ox++) {
          for (let oy = -1; oy <= 1; oy++) {
            const nearby = grid.get(`${gx + ox},${gy + oy}`);

            if (!nearby) continue;

            for (const j of nearby) {
              if (j <= i) continue;

              const other = particles[j];

              const dx = p.x - other.x;
              const dy = p.y - other.y;

              const distanceSquared = dx * dx + dy * dy;

              if (distanceSquared >= linkDistanceSquared) continue;

              const distance = Math.sqrt(distanceSquared);

              const proximity = 1 - distance / linkDistance;

              const cursorNear =
                pointerActive &&
                Math.hypot(
                  (p.x + other.x) / 2 - pointerX,
                  (p.y + other.y) / 2 - pointerY
                ) < 145;

              const opacity =
                proximity * (cursorNear ? 0.48 : light ? 0.2 : 0.25);

              context.beginPath();
              context.moveTo(p.x, p.y);
              context.lineTo(other.x, other.y);

              context.strokeStyle = cursorNear
                ? `rgba(${accent},${opacity})`
                : `rgba(${line},${line},${line},${opacity})`;

              context.lineWidth = cursorNear ? 0.9 : 0.55;
              context.stroke();

              // Animated energy travelling through network connections.
              if (i % 9 === 0 && !staticFrame) {
                const progress = (p.phase * 0.1 + time * 0.00007) % 1;

                const px = p.x + (other.x - p.x) * progress;
                const py = p.y + (other.y - p.y) * progress;

                context.beginPath();
                context.arc(px, py, 1.3, 0, Math.PI * 2);

                context.fillStyle = `rgba(${accent},${0.2 + proximity * 0.55})`;
                context.fill();
              }
            }
          }
        }
      }

      // Draw particles and highlighted nodes.
      for (let i = 0; i < count; i++) {
        const p = particles[i];

        const isHighlighted = i % 12 === 0;

        if (isHighlighted) {
          context.beginPath();
          context.arc(p.x, p.y, 4, 0, Math.PI * 2);

          context.fillStyle = `rgba(${accent},${light ? 0.13 : 0.2})`;
          context.fill();
        }

        context.beginPath();
        context.arc(
          p.x,
          p.y,
          isHighlighted ? p.radius * 1.45 : p.radius,
          0,
          Math.PI * 2
        );

        context.fillStyle = isHighlighted
          ? `rgba(${active},${active},${active},0.82)`
          : `rgba(${line},${line},${line},${light ? 0.55 : 0.72})`;

        context.fill();
      }

      // Interactive cursor energy field.
      if (pointerActive) {
        const radius = 150;

        const gradient = context.createRadialGradient(
          pointerX,
          pointerY,
          0,
          pointerX,
          pointerY,
          radius
        );

        gradient.addColorStop(0, `rgba(${accent},${light ? 0.045 : 0.075})`);
        gradient.addColorStop(1, `rgba(${accent},0)`);

        context.beginPath();
        context.arc(pointerX, pointerY, radius, 0, Math.PI * 2);
        context.fillStyle = gradient;
        context.fill();

        for (let i = 0; i < count; i++) {
          const p = particles[i];

          const distance = Math.hypot(p.x - pointerX, p.y - pointerY);

          if (distance > 145) continue;

          const opacity = (1 - distance / 145) * 0.2;

          context.beginPath();
          context.moveTo(pointerX, pointerY);
          context.lineTo(p.x, p.y);

          context.strokeStyle = `rgba(${accent},${opacity})`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      }

      // Multi-ring click ripples.
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];

        const age = Math.max(
          0,
          Math.min(1, (time - ripple.started) / 1300)
        );

        if (age >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        for (let ring = 0; ring < 3; ring++) {
          const progress = Math.max(0, age - ring * 0.09);

          const radius = progress * 200;
          const opacity = (1 - age) * (0.24 - ring * 0.055);

          context.beginPath();
          context.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);

          context.strokeStyle = `rgba(${accent},${opacity})`;
          context.lineWidth = ring === 0 ? 1.2 : 0.7;
          context.stroke();
        }
      }

      context.restore();

      if (!staticFrame && !document.hidden && !reducedMotion.matches) {
        frame = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY - scrollShiftForPointer();

      pointerActive = true;
    };

    const scrollShiftForPointer = () => Math.sin(scrollY * 0.0012) * 8;

    const onPointerLeave = () => {
      pointerActive = false;
      targetX = -1000;
      targetY = -1000;
    };

    const onClick = (event: MouseEvent) => {
      if (reducedMotion.matches) return;

      if (ripples.length >= 5) ripples.shift();

      ripples.push({
        x: event.clientX,
        y: event.clientY - scrollShiftForPointer(),
        started: performance.now(),
      });
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      cancelAnimationFrame(frame);
      frame = 0;

      if (scrollTimer) clearTimeout(scrollTimer);

      scrollTimer = setTimeout(() => {
        scrollTimer = undefined;
        updateScene();
        previousTime = 0;

        if (document.hidden) return;

        if (reducedMotion.matches) {
          draw(performance.now(), true);
        } else {
          frame = requestAnimationFrame(draw);
        }
      }, 120);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      frame = 0;

      if (scrollTimer) {
        clearTimeout(scrollTimer);
        scrollTimer = undefined;
      }

      previousTime = 0;

      if (!document.hidden && !reducedMotion.matches) {
        updateScene();
        frame = requestAnimationFrame(draw);
      }
    };

    const onMotionChange = () => {
      cancelAnimationFrame(frame);
      frame = 0;

      if (scrollTimer) {
        clearTimeout(scrollTimer);
        scrollTimer = undefined;
      }

      previousTime = 0;

      if (reducedMotion.matches) {
        pointerActive = false;
        draw(performance.now(), true);
      } else if (!document.hidden) {
        frame = requestAnimationFrame(draw);
      }
    };

    const themeObserver = new MutationObserver(() => {
      getTheme();

      if (reducedMotion.matches) {
        draw(performance.now(), true);
      }
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    headings = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main h1, main h2, main h3"
      )
    );

    updateScene();
    getTheme();
    resize();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });

    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotionChange);

    if (!reducedMotion.matches && !document.hidden) {
      frame = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(frame);
      if (scrollTimer) clearTimeout(scrollTimer);

      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);

      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotionChange);

      themeObserver.disconnect();
    };
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="ambient-canvas"
    />
  );
}
