"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function splitWordsIntoSpans(el: HTMLElement, maskWords: boolean): HTMLElement[] {
  const innerSpans: HTMLElement[] = [];

  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? "";
      if (!text.trim()) return;

      const frag = document.createDocumentFragment();
      const parts = text.split(/(\s+)/);

      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const inner = document.createElement("span");
          inner.textContent = part;
          inner.style.display = "inline-block";
          innerSpans.push(inner);

          if (maskWords) {
            const outer = document.createElement("span");
            outer.style.display = "inline-block";
            outer.style.overflow = "hidden";
            outer.style.verticalAlign = "bottom";
            outer.appendChild(inner);
            frag.appendChild(outer);
          } else {
            frag.appendChild(inner);
          }
        }
      }

      node.parentNode?.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(walk);
    }
  };

  walk(el);
  return innerSpans;
}

export function GsapScrollText() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-gsap-heading]").forEach((el) => {
        const words = splitWordsIntoSpans(el, true);
        if (!words.length) return;

        gsap.fromTo(
          words,
          {
            yPercent: 115,
            opacity: 0,
            rotateZ: 2,
          },
          {
            yPercent: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 0.75,
            stagger: 0.06,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-gsap-subtext]").forEach((el) => {
        const words = splitWordsIntoSpans(el, false);
        if (!words.length) return;

        gsap.fromTo(
          words,
          {
            y: 16,
            opacity: 0,
            filter: "blur(4px)",
          },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.55,
            stagger: 0.025,
            delay: 0.14,
            ease: "power3.out",
            clearProps: "filter,transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      const batchEls = gsap.utils.toArray<HTMLElement>("[data-gsap-batch]");
      if (batchEls.length) {
        gsap.set(batchEls, { y: 36, opacity: 0 });
        ScrollTrigger.batch(batchEls, {
          interval: 0.1,
          batchMax: 3,
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
            }),
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
