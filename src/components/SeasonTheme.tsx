"use client";

import { useEffect, useRef } from "react";
import {
  resolveSeason,
  seasonConfig,
  type SeasonId,
} from "@/lib/seasons";

type Particle = {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  drift: number;
  phase: number;
  rotation: number;
  spin: number;
  color: string;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isMobileViewport() {
  return window.innerWidth <= seasonConfig.mobileMaxWidth;
}

function particleCount(season: SeasonId) {
  const counts = seasonConfig.particles[season];
  return isMobileViewport() ? counts.mobile : counts.desktop;
}

function makeParticle(season: SeasonId, width: number, height: number): Particle {
  if (season === "winter") {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: 2 + Math.random() * 3,
      opacity: 0.6 + Math.random() * 0.3,
      speed: 0.28 + Math.random() * 0.32,
      drift: 0.18 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      rotation: 0,
      spin: 0,
      color: "#ffffff",
    };
  }

  if (season === "spring") {
    const blush = Math.random() > 0.45;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 4,
      opacity: 0.45 + Math.random() * 0.3,
      speed: 0.32 + Math.random() * 0.28,
      drift: 0.35 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.02,
      color: blush ? "#f4c2c2" : "#ffffff",
    };
  }

  if (season === "summer") {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 5,
      opacity: 0.35 + Math.random() * 0.3,
      speed: 0.12 + Math.random() * 0.16,
      drift: 0.18 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
      rotation: 0,
      spin: 0,
      color: Math.random() > 0.5 ? "#f0d78c" : "#e8b86d",
    };
  }

  const rust = Math.random() > 0.5;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size: 6 + Math.random() * 4,
    opacity: 0.5 + Math.random() * 0.28,
    speed: 0.26 + Math.random() * 0.24,
    drift: 0.22 + Math.random() * 0.28,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.03,
    color: rust ? "#b4532a" : "#d4a017",
  };
}

function drawParticle(
  ctx: CanvasRenderingContext2D,
  season: SeasonId,
  particle: Particle,
) {
  ctx.save();
  ctx.globalAlpha = particle.opacity;
  ctx.translate(particle.x, particle.y);
  ctx.rotate(particle.rotation);
  ctx.fillStyle = particle.color;

  if (season === "winter") {
    ctx.beginPath();
    ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (season === "spring") {
    ctx.beginPath();
    ctx.ellipse(0, 0, particle.size * 0.55, particle.size * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (season === "summer") {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, particle.size);
    glow.addColorStop(0, particle.color);
    glow.addColorStop(1, "rgba(240, 215, 140, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, -particle.size * 0.55);
    ctx.quadraticCurveTo(particle.size * 0.5, 0, 0, particle.size * 0.55);
    ctx.quadraticCurveTo(-particle.size * 0.5, 0, 0, -particle.size * 0.55);
    ctx.fill();
  }

  ctx.restore();
}

export function SeasonTheme() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = document.documentElement;
    const season = resolveSeason(new Date(), window.location.search);
    root.setAttribute("data-season", season);

    if (!canvas) {
      return () => {
        root.removeAttribute("data-season");
      };
    }

    let context: CanvasRenderingContext2D | null = null;
    try {
      context = canvas.getContext("2d", { alpha: true });
    } catch {
      return () => {
        root.removeAttribute("data-season");
      };
    }
    if (!context) {
      return () => {
        root.removeAttribute("data-season");
      };
    }

    const ctx = context;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];
    let frame = 0;
    let running = false;
    let fadeTimer = 0;
    let resizeTimer = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, seasonConfig.dprCap);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: particleCount(season) }, () =>
        makeParticle(season, width, height),
      );
    };

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      for (const particle of particles) {
        particle.phase += 0.012;
        if (season === "summer") {
          particle.y -= particle.speed * 0.35;
          particle.x += Math.sin(particle.phase) * particle.drift;
          particle.opacity = 0.28 + (Math.sin(particle.phase) + 1) * 0.16;
          if (particle.y < -16) {
            particle.y = height + 12;
            particle.x = Math.random() * width;
          }
        } else {
          particle.y += particle.speed;
          particle.x += Math.sin(particle.phase) * particle.drift;
          if (season !== "winter") {
            particle.x += particle.drift * 0.45;
            particle.rotation += particle.spin;
          }
          if (particle.y > height + 12) {
            particle.y = -12;
            particle.x = Math.random() * width;
          }
        }
        if (particle.x > width + 12) particle.x = -12;
        if (particle.x < -12) particle.x = width + 12;
        drawParticle(ctx, season, particle);
      }
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || document.hidden || prefersReducedMotion()) return;
      running = true;
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const clearCanvas = () => {
      stop();
      ctx.clearRect(0, 0, width, height);
      canvas.classList.remove("is-ready");
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
      }, 80);
    };

    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.clearTimeout(fadeTimer);
        clearCanvas();
      } else {
        canvas.classList.add("is-ready");
        start();
      }
    };

    resize();
    if (!prefersReducedMotion()) {
      fadeTimer = window.setTimeout(() => {
        canvas.classList.add("is-ready");
        start();
      }, seasonConfig.overlayDelayMs);
    } else {
      clearCanvas();
    }

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    motionMedia.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.clearTimeout(fadeTimer);
      window.clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      motionMedia.removeEventListener("change", onMotionChange);
      canvas.classList.remove("is-ready");
      root.removeAttribute("data-season");
    };
  }, []);

  return <canvas ref={canvasRef} className="season-canvas" aria-hidden="true" />;
}
