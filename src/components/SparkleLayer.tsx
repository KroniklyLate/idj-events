"use client";

import { useEffect, useRef } from "react";

function readMotionToken(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function burst(layer: HTMLElement, x: number, y: number) {
  const count = Math.min(
    10,
    Math.max(6, Number.parseInt(readMotionToken("--ds-sparkle-count", "8"), 10) || 8),
  );
  const duration = readMotionToken("--ds-duration-sparkle", "600ms");
  const lifetime = Number.parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000) + 40;

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = 36 + Math.random() * 22;
    particle.className = i % 2 === 0 ? "sparkle-particle" : "sparkle-particle is-white";
    particle.setAttribute("aria-hidden", "true");
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty("--sparkle-dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--sparkle-dy", `${Math.sin(angle) * distance}px`);
    layer.appendChild(particle);
    window.setTimeout(() => {
      particle.remove();
    }, lifetime);
  }
}

function primaryTarget(eventTarget: EventTarget | null) {
  if (!(eventTarget instanceof Element)) return null;
  const button = eventTarget.closest(".btn-primary");
  if (!(button instanceof HTMLElement)) return null;
  if (button.hasAttribute("disabled") || button.getAttribute("aria-disabled") === "true") {
    return null;
  }
  return button;
}

export function sparkleAt(x: number, y: number) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;
  const layer = document.querySelector(".sparkle-layer");
  if (layer instanceof HTMLElement) burst(layer, x, y);
}

export function SparkleLayer() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    function onPointerDown(event: PointerEvent) {
      if (prefersReducedMotion() || event.button !== 0) return;
      if (!primaryTarget(event.target) || !layerRef.current) return;
      burst(layerRef.current, event.clientX, event.clientY);
    }

    function onClick(event: MouseEvent) {
      // Keyboard activation fires click with detail 0; pointer presses already sparkled.
      if (prefersReducedMotion() || event.detail !== 0) return;
      const button = primaryTarget(event.target);
      if (!button || !layerRef.current) return;
      const rect = button.getBoundingClientRect();
      burst(layerRef.current, rect.left + rect.width / 2, rect.top + rect.height / 2);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return <div ref={layerRef} className="sparkle-layer" aria-hidden="true" />;
}
