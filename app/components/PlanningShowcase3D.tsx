"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function AnimatedNumber({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 950,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-GB");

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface Stage {
  num: string;
  pillLabel: string;
  bg: string;
  color: string;
  phoneBg: string;
  phoneColor: string;
  notchText: string;
  fbTop: { lbl: string; val: string };
  fbBot: { lbl: string; val: string };
  chips: string[];
  title: string;
  desc: string;
  fine: boolean;
}

const STAGES: Stage[] = [
  {
    num: "01",
    pillLabel: "1. Family gifts",
    bg: "#B9A6FF",
    color: "#14173A",
    phoneBg: "#FFF6EC",
    phoneColor: "#14173A",
    notchText: "+£100 from Grandma",
    fbTop: { lbl: "New Gift", val: "🎉 +£100" },
    fbBot: { lbl: "Bugaboo Pram", val: "76% Funded" },
    chips: ["No wasted gifts", "Instant bank transfer", "Shareable link"],
    title: "Family gifts",
    desc: "Your family\u2019s cash contributions & gifts go towards what you actually need. No more unwanted and wasted presents.",
    fine: false,
  },
  {
    num: "02",
    pillLabel: "2. Discounts",
    bg: "#C6F24E",
    color: "#14173A",
    phoneBg: "#FFF6EC",
    phoneColor: "#14173A",
    notchText: "15% off unlocked",
    fbTop: { lbl: "Total Saved", val: "💸 £142" },
    fbBot: { lbl: "Partner Perks", val: "40+ Brands" },
    chips: ["Auto-applied perks", "Prams & nappies", "Mama meetups"],
    title: "Discounts",
    desc: "Brand discounts when you need them most, from that £500 pram to nappies and mama meetup matcha.",
    fine: false,
  },
  {
    num: "03",
    pillLabel: "3. Child\u2019s wealth",
    bg: "#3B4BFF",
    color: "#FFF6EC",
    phoneBg: "#3B4BFF",
    phoneColor: "#FFF6EC",
    notchText: "Portfolio +12.4%",
    fbTop: { lbl: "Annual Growth", val: "📈 +12.4%" },
    fbBot: { lbl: "Age 18 Goal", val: "£14,820" },
    chips: ["Junior ISA", "Family top-ups", "Long-term growth"],
    title: "Your child\u2019s wealth",
    desc: "Options to help grow your child\u2019s wealth.",
    fine: true,
  },
];

export function PlanningShowcase3D() {
  const [stageIdx, setStageIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [flipping, setFlipping] = useState(false);
  const [notchExpanded, setNotchExpanded] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [appliedPerks, setAppliedPerks] = useState<Record<string, boolean>>({});
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const smoothCardX = useSpring(cardX, { stiffness: 180, damping: 22 });
  const smoothCardY = useSpring(cardY, { stiffness: 180, damping: 22 });
  const cardRotateY = useTransform(smoothCardX, [-0.5, 0.5], [-6, 6]);
  const cardRotateX = useTransform(smoothCardY, [-0.5, 0.5], [6, -6]);

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  const stage = STAGES[stageIdx];

  const triggerNotch = useCallback(() => {
    const t0 = setTimeout(() => setNotchExpanded(false), 0);
    const t1 = setTimeout(() => setNotchExpanded(true), 120);
    const t2 = setTimeout(() => setNotchExpanded(false), 3200);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const cleanup = triggerNotch();
    return cleanup;
  }, [stageIdx, triggerNotch]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setFlipping(true);
      setTimeout(() => setStageIdx((p) => (p + 1) % STAGES.length), 240);
      setTimeout(() => setFlipping(false), 720);
    }, 4800);
    return () => clearInterval(id);
  }, [autoPlay]);

  const goTo = (nextIdx: number) => {
    if (nextIdx === stageIdx) return;
    setFlipping(true);
    setTimeout(() => setStageIdx(nextIdx), 240);
    setTimeout(() => setFlipping(false), 720);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2000);
  };

  const togglePerk = (key: string, label: string) => {
    setAppliedPerks((prev) => {
      const next = !prev[key];
      showToast(next ? `${label} perk activated!` : `${label} removed`);
      return { ...prev, [key]: next };
    });
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      {/* Left: 3D Phone + Ambient Glow + Floating Badges */}
      <div
        className="lg:col-span-5 relative flex justify-center items-center py-6"
        style={{ perspective: "1200px" }}
      >
        {/* Ambient Glow */}
        <div
          className="pointer-events-none absolute w-[340px] h-[460px] rounded-full blur-[75px] opacity-45 z-0 transition-colors duration-600"
          style={{ background: stage.bg }}
        />

        {/* 3D Phone */}
        <div
          className={`mm-phone-3d relative z-[1] w-[295px] max-w-full aspect-[1242/2604] ${
            flipping ? "flipping" : ""
          }`}
        >
          {/* Side Buttons */}
          <div
            className="absolute -right-[5px] top-[140px] w-1 h-[54px] bg-[#2a2f66] rounded-r"
            style={{ transform: "translateZ(-6px)" }}
          />
          <div
            className="absolute -left-[5px] top-[115px] w-1 h-[36px] bg-[#2a2f66] rounded-l"
            style={{ transform: "translateZ(-6px)" }}
          />
          <div
            className="absolute -left-[5px] top-[162px] w-1 h-[36px] bg-[#2a2f66] rounded-l"
            style={{ transform: "translateZ(-6px)" }}
          />

          {/* Phone Frame */}
          <div
            className="relative w-full h-full rounded-[52px] border-[10px] border-[#14173A] overflow-hidden flex flex-col transition-colors duration-450 shadow-[28px_36px_70px_rgba(20,23,58,0.35)]"
            style={{ background: stage.phoneBg, color: stage.phoneColor }}
          >
            {/* Statusbar + Dynamic Island */}
            <div className="flex justify-between items-center px-5 pt-3 pb-0.5 text-[11px] font-extrabold shrink-0 z-[5]">
              <span>9:41</span>
              <div
                className={`h-6 bg-[#14173A] rounded-full flex items-center px-2.5 text-[#FFF6EC] text-[10px] font-extrabold whitespace-nowrap overflow-hidden transition-all duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  notchExpanded ? "w-[172px] justify-between" : "w-[90px] justify-center"
                }`}
              >
                <span
                  className={`transition-opacity duration-250 delay-150 ${
                    notchExpanded ? "opacity-100" : "opacity-0 w-0"
                  }`}
                >
                  {stage.notchText}
                </span>
                <div
                  className="w-[9px] h-[9px] rounded-full shrink-0"
                  style={{
                    background: "radial-gradient(circle,#3b4bff 20%,#0b0d24 70%)",
                  }}
                />
              </div>
              <span>5G</span>
            </div>

            {/* Screen Content */}
            <div
              key={stageIdx}
              className="flex-1 px-4 pt-2.5 pb-2 flex flex-col gap-2.5 overflow-hidden relative"
            >
              {stageIdx === 0 && (
                <>
                  <div className="mm-anim-in mm-d1 flex justify-between items-center">
                    <span className="font-display-lower text-[20px]">Family gifts</span>
                    <span className="bg-[#B9A6FF] text-[#14173A] text-[11px] font-extrabold px-2.5 py-1 rounded-full">
                      Week 24
                    </span>
                  </div>
                  <div className="mm-anim-in mm-d2 bg-[#B9A6FF] rounded-[20px] p-3.5 text-[#14173A]">
                    <div className="flex justify-between text-[11px] font-bold opacity-80">
                      <span>ACTIVE GOAL</span>
                      <span>
                        <AnimatedNumber target={76} suffix="%" />
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline mt-0.5">
                      <span className="text-[16px] font-extrabold">Bugaboo Pram</span>
                      <span className="text-[13px] font-extrabold">
                        <AnimatedNumber target={380} prefix="£" /> / £500
                      </span>
                    </div>
                    <div className="h-[9px] bg-[#14173A]/15 rounded-full overflow-hidden mt-2">
                      <div className="mm-bar-fill h-full rounded-full bg-[#3B4BFF]" />
                    </div>
                  </div>
                  <div className="mm-anim-in mm-d3 text-[10px] font-extrabold opacity-55 tracking-[0.05em]">
                    RECENT CONTRIBUTIONS
                  </div>
                  {[
                    { init: "GR", name: "Grandma Rose", amt: "+£100", bg: "#B9A6FF", fg: "#14173A", d: "mm-d3" },
                    { init: "UD", name: "Uncle Dan", amt: "+£50", bg: "#C6F24E", fg: "#14173A", d: "mm-d4" },
                    { init: "AM", name: "Auntie Maya", amt: "+£30", bg: "#3B4BFF", fg: "#FFF6EC", d: "mm-d5" },
                  ].map((r) => (
                    <button
                      key={r.name}
                      type="button"
                      onClick={() => showToast(`Thanked ${r.name}!`)}
                      className={`mm-anim-in ${r.d} flex items-center justify-between bg-white border border-[#14173A]/10 rounded-[16px] px-3 py-2.5 text-[13px] font-bold shadow-xs cursor-pointer transition-transform hover:scale-[1.02] text-[#14173A]`}
                    >
                      <span className="flex items-center">
                        <span
                          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[11px] font-extrabold mr-2 shrink-0"
                          style={{ background: r.bg, color: r.fg }}
                        >
                          {r.init}
                        </span>
                        {r.name}
                      </span>
                      <span className="text-[#3B4BFF] font-extrabold">{r.amt}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => showToast("Gift link copied!")}
                    className="mm-cta-pill mt-auto text-center py-3 rounded-full text-[13px] font-extrabold cursor-pointer bg-[#C6F24E] text-[#14173A] shadow-md"
                  >
                    + Share gift link
                  </button>
                </>
              )}

              {stageIdx === 1 && (
                <>
                  <div className="mm-anim-in mm-d1 flex justify-between items-center">
                    <span className="font-display-lower text-[20px]">Discounts</span>
                    <span className="bg-[#C6F24E] text-[#14173A] text-[11px] font-extrabold px-2.5 py-1 rounded-full">
                      <AnimatedNumber target={142} prefix="£" suffix=" saved" />
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast("15% Pram code applied!")}
                    className="mm-anim-in mm-d2 text-left bg-[#C6F24E] rounded-[20px] p-3.5 text-[#14173A] cursor-pointer relative overflow-hidden"
                  >
                    <div className="text-[10px] font-extrabold opacity-75 tracking-[0.05em]">
                      FEATURED PERK
                    </div>
                    <div className="text-[18px] font-extrabold mt-0.5">15% off Prams</div>
                    <div className="text-[11px] font-semibold mt-0.5 opacity-85">
                      Tap to apply at checkout
                    </div>
                  </button>
                  <div className="mm-anim-in mm-d3 text-[10px] font-extrabold opacity-55 tracking-[0.05em]">
                    EVERYDAY ESSENTIALS
                  </div>
                  {[
                    { k: "nappies", label: "Nappies & Wipes", badge: "20% OFF", d: "mm-d3" },
                    { k: "matcha", label: "Mama Matcha", badge: "FREE OAT", d: "mm-d4" },
                    { k: "babywear", label: "Organic Babywear", badge: "15% OFF", d: "mm-d5" },
                  ].map((item) => {
                    const active = !!appliedPerks[item.k];
                    return (
                      <button
                        key={item.k}
                        type="button"
                        onClick={() => togglePerk(item.k, item.label)}
                        className={`mm-anim-in ${item.d} flex items-center justify-between bg-white border border-[#14173A]/10 rounded-[16px] px-3 py-2.5 text-[13px] font-bold shadow-xs cursor-pointer transition-transform hover:scale-[1.02] text-[#14173A]`}
                      >
                        <span>{item.label}</span>
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold"
                          style={{
                            background: active ? "#C6F24E" : "#14173A",
                            color: active ? "#14173A" : "#FFF6EC",
                          }}
                        >
                          {active ? "APPLIED ✓" : item.badge}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => showToast("Showing 40+ partner brands")}
                    className="mm-cta-pill mt-auto text-center py-3 rounded-full text-[13px] font-extrabold cursor-pointer bg-[#14173A] text-[#FFF6EC] shadow-md"
                  >
                    Browse 40+ brands
                  </button>
                </>
              )}

              {stageIdx === 2 && (
                <>
                  <div className="mm-anim-in mm-d1 flex justify-between items-center">
                    <span className="font-display-lower text-[20px] text-[#FFF6EC]">
                      Child&rsquo;s wealth
                    </span>
                    <span className="bg-[#C6F24E] text-[#14173A] text-[11px] font-extrabold px-2.5 py-1 rounded-full">
                      <AnimatedNumber target={12.4} prefix="+" suffix="%" decimals={1} />
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast("Age 18 projection: £14,820")}
                    className="mm-anim-in mm-d2 text-left bg-[#FFF6EC]/15 rounded-[20px] p-3.5 cursor-pointer"
                  >
                    <div className="text-[11px] font-bold opacity-80">
                      Projected at age 18
                    </div>
                    <div className="text-[28px] font-extrabold mt-0.5 text-[#C6F24E]">
                      <AnimatedNumber target={14820} prefix="£" duration={1100} />
                    </div>
                    <svg
                      viewBox="0 0 220 70"
                      className="w-full h-[64px] mt-2 overflow-visible"
                    >
                      <defs>
                        <linearGradient id="mmChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#C6F24E" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#C6F24E" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M5,60 Q55,54 100,40 T210,10 L210,70 L5,70 Z"
                        fill="url(#mmChartGrad)"
                      />
                      <path
                        className="mm-chart-line"
                        d="M5,60 Q55,54 100,40 T210,10"
                        fill="none"
                        stroke="#C6F24E"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <circle
                        className="mm-chart-dot"
                        cx="210"
                        cy="10"
                        r="5"
                        fill="#C6F24E"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast("Junior ISA active")}
                    className="mm-anim-in mm-d3 flex items-center justify-between bg-white/15 rounded-[16px] px-3 py-2.5 text-[13px] font-bold cursor-pointer text-[#FFF6EC] hover:bg-white/20 transition-colors"
                  >
                    <span>Junior ISA</span>
                    <span className="text-[#C6F24E] font-extrabold">Active</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast("Family top-ups enabled")}
                    className="mm-anim-in mm-d4 flex items-center justify-between bg-white/15 rounded-[16px] px-3 py-2.5 text-[13px] font-bold cursor-pointer text-[#FFF6EC] hover:bg-white/20 transition-colors"
                  >
                    <span>Family top-ups</span>
                    <span className="text-[#C6F24E] font-extrabold">+£75/mo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast("Top-up link ready")}
                    className="mm-cta-pill mt-auto text-center py-3 rounded-full text-[13px] font-extrabold cursor-pointer bg-[#C6F24E] text-[#14173A] shadow-md"
                  >
                    + Top up child&rsquo;s pot
                  </button>
                </>
              )}

              {/* Toast */}
              <div
                className={`absolute bottom-14 left-4 right-4 bg-[#14173A] text-[#FFF6EC] py-2.5 px-3.5 rounded-[14px] text-[12px] font-extrabold text-center pointer-events-none transition-all duration-250 z-[8] ${
                  toastMsg ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                }`}
              >
                {toastMsg}
              </div>
            </div>

            <div className="w-[104px] h-1 rounded-full bg-current opacity-25 mx-auto my-2 shrink-0" />
          </div>
        </div>
      </div>

      {/* Right: Pills + Text Card + Controls */}
      <div className="lg:col-span-7 flex flex-col gap-6 items-start">
        {/* Stage Pills */}
        <div className="flex gap-2.5 flex-wrap items-center">
          {STAGES.map((s, idx) => {
            const isActive = idx === stageIdx;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => goTo(idx)}
                className={`relative overflow-hidden font-extrabold text-[14px] px-5 py-2.5 rounded-full border-2 border-[#14173A] cursor-pointer transition-all duration-250 ${
                  isActive
                    ? "text-[#FFF6EC] -translate-y-0.5 shadow-[0_8px_18px_rgba(20,23,58,0.18)]"
                    : "bg-[#FFF6EC] text-[#14173A] hover:bg-[#14173A]/8 hover:-translate-y-0.5"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeStagePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#14173A] -z-10"
                  />
                )}
                <span className="relative z-10">{s.pillLabel}</span>
                {isActive && autoPlay && (
                  <span
                    key={stageIdx}
                    className="mm-pill-bar-run absolute bottom-0 left-0 h-[3px] bg-[#C6F24E] z-10"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Text Card */}
        <div style={{ perspective: "1200px" }} className="w-full">
          <motion.div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{
              background: stage.bg,
              color: stage.color,
              rotateX: cardRotateX,
              rotateY: cardRotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative overflow-hidden rounded-[36px] p-8 sm:p-10 w-full min-h-[280px] flex flex-col justify-between gap-5 shadow-[0_24px_54px_rgba(20,23,58,0.12)] border-2 border-[#14173A]/10 transition-colors duration-450"
          >
          <div className="absolute right-7 top-4 text-[96px] font-extrabold opacity-10 leading-none pointer-events-none select-none">
            {stage.num}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stage.num}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } },
                exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
              }}
              className="flex flex-col gap-3 relative z-[1]"
            >
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 14, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 24 } },
                  exit: { opacity: 0, y: -10, transition: { duration: 0.16 } },
                }}
                className={`self-start text-[11px] font-extrabold uppercase tracking-[0.08em] px-3 py-1 rounded-full ${
                  stageIdx === 2
                    ? "bg-white/15 text-[#C6F24E]"
                    : "bg-[#14173A]/10 text-[#14173A]"
                }`}
              >
                Step {stage.num} of 03
              </motion.span>
              <motion.h3
                variants={{
                  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                  exit: { opacity: 0, y: -16, filter: "blur(6px)", transition: { duration: 0.2 } },
                }}
                className="font-display-lower m-0 text-[clamp(34px,4vw,52px)] leading-[0.98]"
              >
                {stage.title}
              </motion.h3>
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                  exit: { opacity: 0, y: -12, filter: "blur(4px)", transition: { duration: 0.18 } },
                }}
                className="m-0 text-[18px] sm:text-[19px] leading-[1.45] font-medium"
              >
                {stage.desc}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col gap-3 relative z-[1]">
            <div className="flex gap-2 flex-wrap">
              {stage.chips.map((c) => (
                <span
                  key={c}
                  className={`inline-flex items-center gap-1.5 text-[12px] font-extrabold px-3.5 py-1.5 rounded-full backdrop-blur-sm ${
                    stageIdx === 2
                      ? "bg-white/20 text-[#FFF6EC]"
                      : "bg-white/65 text-[#14173A]"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75" />
                  {c}
                </span>
              ))}
            </div>
            {stage.fine && (
              <p className="m-0 text-[11px] opacity-80">
                *Investments can go down as well as up. Capital at risk.
              </p>
            )}
          </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="w-full flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => goTo((stageIdx - 1 + STAGES.length) % STAGES.length)}
              className="font-extrabold text-[15px] px-6 py-3.5 rounded-full border-2 border-[#14173A] bg-transparent text-[#14173A] cursor-pointer transition-all hover:bg-[#14173A] hover:text-[#FFF6EC]"
            >
              &larr; Prev
            </button>
            <button
              type="button"
              onClick={() => goTo((stageIdx + 1) % STAGES.length)}
              className="btn-awesome font-extrabold text-[15px] px-6 py-3.5 rounded-full bg-[#C6F24E] text-[#14173A] cursor-pointer"
            >
              Next stage &rarr;
            </button>
          </div>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="font-extrabold text-[14px] px-5 py-3 rounded-full border-2 border-[#14173A]/30 bg-transparent text-[#14173A] cursor-pointer transition-all hover:border-[#14173A]"
          >
            Auto-play: {autoPlay ? "ON" : "OFF"}
          </button>
        </div>
      </div>
    </div>
  );
}
