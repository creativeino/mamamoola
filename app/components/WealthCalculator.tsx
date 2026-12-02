"use client";

import { useEffect, useRef, useState } from "react";

function useAnimatedNumber(target: number, duration = 350) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const start = currentRef.current;
    const diff = target - start;
    if (Math.abs(diff) < 1) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = start + diff * eased;
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return display;
}

function formatGBP(x: number) {
  return Math.round(x).toLocaleString("en-GB");
}

function futureValue(monthly: number, members: number, years: number, rate: number) {
  const c = monthly * members;
  const n = years * 12;
  const r = rate / 100 / 12;
  const total = c * ((Math.pow(1 + r, n) - 1) / r);
  const given = c * n;
  return { total, given, growth: total - given };
}

const RATES = [
  { label: "Low 2%", value: 2 },
  { label: "Medium 5%", value: 5 },
  { label: "High 8%", value: 8 },
] as const;

export function WealthCalculator() {
  const [monthly, setMonthly] = useState(10);
  const [members, setMembers] = useState(5);
  const [years, setYears] = useState(18);
  const [rate, setRate] = useState(5);

  const { total, given, growth } = futureValue(monthly, members, years, rate);
  const animTotal = useAnimatedNumber(total);
  const animGiven = useAnimatedNumber(given);
  const animGrowth = useAnimatedNumber(growth);
  const givenPct = total > 0 ? Math.round((given / total) * 100) : 50;

  return (
    <div className="w-full box-border bg-[#B9A6FF] text-[#14173A] rounded-[36px] p-[clamp(20px,2.4vw,28px)] flex flex-col gap-[14px] shadow-[0_20px_48px_rgba(20,23,58,0.22)]">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="monthly"
          className="flex flex-row justify-between gap-3 font-extrabold text-[16px]"
        >
          <span>Each person giving, per month</span>
          <span>£{monthly}</span>
        </label>
        <input
          id="monthly"
          type="range"
          min={5}
          max={100}
          step={5}
          value={monthly}
          onChange={(e) => setMonthly(Number(e.target.value))}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="members"
          className="flex flex-row justify-between gap-3 font-extrabold text-[16px]"
        >
          <span>People in your Guardian Circle</span>
          <span>{members}</span>
        </label>
        <input
          id="members"
          type="range"
          min={1}
          max={10}
          step={1}
          value={members}
          onChange={(e) => setMembers(Number(e.target.value))}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="years"
          className="flex flex-row justify-between gap-3 font-extrabold text-[16px]"
        >
          <span>Years until your child is 18</span>
          <span>{years}</span>
        </label>
        <input
          id="years"
          type="range"
          min={1}
          max={18}
          step={1}
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
        />
      </div>

      <div role="group" aria-label="Growth rate" className="flex flex-row gap-[10px]">
        {RATES.map((item) => {
          const active = rate === item.value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              onClick={() => setRate(item.value)}
              className={`font-extrabold text-[15px] rounded-full border-2 border-[#14173A] py-2 px-1.5 cursor-pointer flex-1 min-w-0 transition-colors ${
                active
                  ? "bg-[#14173A] text-[#FFF6EC]"
                  : "bg-transparent text-[#14173A] hover:bg-[#14173A]/10"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="bg-[#C6F24E] text-[#14173A] rounded-[24px] py-[clamp(14px,2vw,20px)] px-[clamp(18px,2.4vw,24px)] flex flex-col gap-2 shadow-sm transition-transform duration-300 hover:scale-[1.01]">
        <span className="text-[16px] font-bold">Could grow to</span>
        <span className="font-display-lower text-[clamp(34px,4vw,54px)] leading-none text-[#14173A] normal-case! tabular-nums">
          £{formatGBP(animTotal)}
        </span>
        {/* Visual Given vs Growth Bar */}
        <div className="h-2 w-full rounded-full bg-[#14173A]/15 overflow-hidden flex">
          <div
            className="h-full bg-[#14173A] transition-all duration-500 ease-out"
            style={{ width: `${givenPct}%` }}
          />
          <div
            className="h-full bg-[#3B4BFF] transition-all duration-500 ease-out"
            style={{ width: `${100 - givenPct}%` }}
          />
        </div>
        <div className="flex flex-row flex-wrap gap-y-1 gap-x-6 text-[15px] font-medium tabular-nums">
          <span>Total given: £{formatGBP(animGiven)}</span>
          <span>Growth: £{formatGBP(animGrowth)}</span>
        </div>
      </div>

      <p className="m-0 text-[13px] leading-[1.4] text-[#14173A]">
        Illustration only, at {rate}% growth a year. Capital at risk.
      </p>
    </div>
  );
}
