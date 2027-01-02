"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function inHero(el: Element) {
  return Boolean(el.closest("[data-hero]"));
}

function alreadyInView(el: Element) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
}

export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.classList.remove("motion-ready");
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      root.classList.remove("motion-ready");
      return;
    }

    root.classList.add("motion-ready");

    const hero = document.querySelector("[data-hero]");
    const shimmerTarget =
      hero?.querySelector<HTMLElement>(".btn-primary") ??
      hero?.querySelector<HTMLElement>("a[class*='bg-gold-500'], button[class*='bg-gold-500']");
    if (shimmerTarget) {
      shimmerTarget.classList.add("btn-shimmer");
    }

    const revealNodes = [
      ...document.querySelectorAll<HTMLElement>(
        "main h2, main .glass-panel, main .glass-panel-soft, main article",
      ),
    ].filter((el) => !inHero(el) && !el.closest("[data-reveal-skip]"));

    const groups = new Map<Element, HTMLElement[]>();
    for (const el of revealNodes) {
      el.setAttribute("data-reveal", "");
      const group = el.parentElement ?? el;
      const list = groups.get(group) ?? [];
      list.push(el);
      groups.set(group, list);
    }

    for (const list of groups.values()) {
      list.forEach((el, index) => {
        const delay = Math.min(index * 70, 420);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
      });
    }

    let observer: IntersectionObserver;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          if (!observer) return;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0, rootMargin: "64px 0px 18% 0px" },
      );
    } catch {
      root.classList.remove("motion-ready");
      revealNodes.forEach((el) => {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-revealed", "reveal-immediate");
      });
      return;
    }

    for (const el of revealNodes) {
      if (alreadyInView(el)) {
        el.classList.add("is-revealed", "reveal-immediate");
      } else {
        observer.observe(el);
      }
    }

    const revealVisible = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((el) => {
        if (!alreadyInView(el)) return;
        el.classList.add("is-revealed");
        observer.unobserve(el);
      });
    };

    const fallback = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((el) => {
        el.classList.add("is-revealed", "reveal-immediate");
      });
    }, 2500);

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.visualViewport?.addEventListener("resize", revealVisible);
    window.addEventListener("resize", revealVisible);
    window.addEventListener("orientationchange", revealVisible);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", revealVisible);
      window.visualViewport?.removeEventListener("resize", revealVisible);
      window.removeEventListener("resize", revealVisible);
      window.removeEventListener("orientationchange", revealVisible);
    };
  }, [pathname]);

  useEffect(() => {
    const pressSelector = ".btn, .card-interactive, .press-feedback, button, a.btn";

    function pressTarget(target: EventTarget | null) {
      if (!(target instanceof Element)) return null;
      const el = target.closest(pressSelector);
      return el instanceof HTMLElement ? el : null;
    }

    function clearPressed() {
      document.querySelectorAll(".is-pressed").forEach((el) => el.classList.remove("is-pressed"));
    }

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const el = pressTarget(event.target);
      if (!el || el.hasAttribute("disabled")) return;
      el.classList.add("is-pressed");
    }

    // Empty touchstart keeps :active/press feedback reliable on iOS Safari.
    function onTouchStart() {}

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", clearPressed);
    document.addEventListener("pointercancel", clearPressed);
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchend", clearPressed, { passive: true });
    document.addEventListener("touchcancel", clearPressed, { passive: true });
    window.addEventListener("blur", clearPressed);
    window.addEventListener("pointerup", clearPressed);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", clearPressed);
      document.removeEventListener("pointercancel", clearPressed);
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchend", clearPressed);
      document.removeEventListener("touchcancel", clearPressed);
      window.removeEventListener("blur", clearPressed);
      window.removeEventListener("pointerup", clearPressed);
      clearPressed();
    };
  }, []);

  return null;
}
