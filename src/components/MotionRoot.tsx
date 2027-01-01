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

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of revealNodes) {
      if (alreadyInView(el)) {
        el.classList.add("is-revealed", "reveal-immediate");
      } else {
        observer.observe(el);
      }
    }

    const fallback = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((el) => {
        el.classList.add("is-revealed", "reveal-immediate");
      });
    }, 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [pathname]);

  return null;
}
