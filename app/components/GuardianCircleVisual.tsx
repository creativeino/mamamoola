"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GuardianCircleVisual() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-parallax-photo]",
        { y: 24 },
        {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
      gsap.fromTo(
        "[data-parallax-phone]",
        { y: 40 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
      gsap.fromTo(
        "[data-parallax-badge]",
        { y: 16 },
        {
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative w-full max-w-[440px] h-[340px] sm:h-[430px]"
      style={{ perspective: "1200px" }}
    >
      <img
        data-parallax-photo
        src="/images/guardian-grandma-baby.jpg"
        alt="Grandmother kissing her grandchild"
        className="absolute right-0 top-0 w-[68%] h-full object-cover object-[60%_40%] rounded-[36px] block shadow-[0_24px_48px_rgba(20,23,58,0.22)]"
      />
      <div
        data-parallax-phone
        className="mm-phone-3d absolute left-0 bottom-0 w-[46%] z-10 overflow-hidden rounded-[24px]"
      >
        <div className="hero-phone-sheen pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/35 to-transparent z-20" />
        <img
          src="/images/guardian-pots-screen.png"
          alt="Mama Moola pots screen"
          className="w-full h-auto block drop-shadow-[16px_24px_34px_rgba(20,23,58,0.38)]"
        />
      </div>
      <div
        data-parallax-badge
        className="mm-badge-float absolute top-5 right-0 md:right-[-60px] z-20 bg-[#FFF6EC] text-[#14173A] border-[1.5px] border-[#14173A] rounded-[16px] py-[7px] pr-3 pl-[7px] flex flex-row items-center gap-[9px] w-[240px] max-w-[92%] shadow-md"
      >
        <span className="font-display-lower flex-none w-[30px] h-[30px] rounded-[9px] bg-[#3B4BFF] text-[#C6F24E] flex items-center justify-center text-[20px] leading-none">
          £
        </span>
        <span className="flex flex-col gap-[1px] min-w-0 flex-1">
          <span className="flex flex-row justify-between text-[11px] font-medium text-[#5B5F86]">
            <span>MAMA MOOLA</span>
            <span>now</span>
          </span>
          <span className="font-extrabold text-[13px] leading-[1.2] whitespace-nowrap">
            Nana just sent £25
          </span>
          <span className="text-[11px] font-medium text-[#2B2F5C] whitespace-nowrap">
            to your stroller pot
          </span>
        </span>
      </div>
    </div>
  );
}
