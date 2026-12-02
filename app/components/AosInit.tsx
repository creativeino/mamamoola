"use client";

import { useEffect } from "react";

export function AosInit() {
  useEffect(() => {
    const reveal = (el: HTMLElement) => {
      if (el.getAttribute("data-aos-in") === "true") return;
      const delay = el.getAttribute("data-aos-delay");
      if (delay) {
        el.style.transitionDelay = `${delay}ms`;
      }
      el.setAttribute("data-aos-in", "true");
    };

    const checkVisible = () => {
      const els = document.querySelectorAll<HTMLElement>(
        '[data-aos]:not([data-aos-in="true"])'
      );
      const triggerY = window.innerHeight * 0.92;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top <= triggerY) {
          reveal(el);
        }
      });
    };

    const timer = setTimeout(checkVisible, 120);
    window.addEventListener("scroll", checkVisible, { passive: true });
    window.addEventListener("resize", checkVisible, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", checkVisible);
      window.removeEventListener("resize", checkVisible);
    };
  }, []);

  return null;
}
