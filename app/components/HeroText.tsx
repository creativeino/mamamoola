"use client";

import { useEffect, useState } from "react";

const JOIN_URL = "/waitlist";

export function HeroText() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const reveal = (delayMs: number) => ({
    transitionDelay: `${delayMs}ms`,
  });

  return (
    <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-7 items-start">
      <h1
        style={reveal(80)}
        className={`font-display-lower m-0 text-[clamp(48px,6.8vw,96px)] leading-[0.98] text-balance transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted
            ? "opacity-100 translate-y-0 blur-0"
            : "opacity-0 translate-y-8 blur-[6px]"
        }`}
      >
        Maternity, Money, Made{" "}
        <span className="text-[#C6F24E]">simple.</span>
      </h1>

      <p
        style={reveal(220)}
        className={`m-0 text-[24px] leading-[1.3] font-bold max-w-[560px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted
            ? "opacity-100 translate-y-0 blur-0"
            : "opacity-0 translate-y-8 blur-[6px]"
        }`}
      >
        Save for what matters. Let family contribute.
        <br />
        Make your money go further.
      </p>

      <p
        style={reveal(360)}
        className={`-mt-2 mb-0 text-[18px] leading-[1.45] font-medium max-w-[520px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted
            ? "opacity-92 translate-y-0 blur-0"
            : "opacity-0 translate-y-8 blur-[6px]"
        }`}
      >
        From pregnancy onwards, Mama Moola helps you build your child&apos;s
        wealth, with family cash gifts, everyday savings and rewards all working
        together.
      </p>

      <div
        style={reveal(480)}
        className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-6 scale-95"
        }`}
      >
        <a
          href={JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-btn btn-awesome inline-block bg-[#C6F24E] text-[#14173A] font-extrabold no-underline rounded-full text-[20px] py-5 px-9"
        >
          Join the waiting list
        </a>
      </div>
    </div>
  );
}
