"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const STAGES = [
  { value: "pregnant", label: "pregnant" },
  { value: "baby_under_1", label: "baby under 1" },
  { value: "little_one_1_4", label: "little one 1–4" },
  { value: "not_yet", label: "not yet" },
  { value: "twins_or_more", label: "twins or more" },
  { value: "other", label: "other" },
];

function StatCounter({ target }: { target: number }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    const timer = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 220);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <motion.span
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
      className="font-display-lower text-[56px] sm:text-[76px] leading-none shrink-0 tabular-nums"
    >
      {val}%
    </motion.span>
  );
}

function WaitlistContent() {
  const searchParams = useSearchParams();
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedStages, setSelectedStages] = useState<string[]>([]);
  const [moneyWorry, setMoneyWorry] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefill = (searchParams.get("email") || "").trim();
    if (prefill) setEmail(prefill);
  }, [searchParams]);

  const toggleStage = (val: string) => {
    setSelectedStages((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
    setErrors((prev) => ({ ...prev, stage: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!firstName.trim()) {
      nextErrors.first_name = "what should we call you?";
    }
    if (!email.trim()) {
      nextErrors.email = "i'll need your email to let you know when we're ready.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "hmm, that email doesn't look quite right. mind checking it?";
    }
    if (selectedStages.length === 0) {
      nextErrors.stage = "pick whatever fits, it really helps me.";
    }
    if (!consent) {
      nextErrors.consent =
        "tick this so i'm allowed to email you. just the good stuff, promise.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <main className="max-w-[520px] mx-auto px-4 pt-4 pb-10 flex flex-col gap-3">
      {/* Back to home */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          href="/"
          className="inline-block text-[14px] font-extrabold text-[#14173A] no-underline hover:underline"
        >
          &larr; Back to Mama Moola
        </Link>
      </motion.div>

      {/* Top Intro Card */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="bg-[#3B4BFF] text-[#FFF6EC] rounded-[32px] px-[22px] pt-6 pb-[26px] flex flex-col gap-4 shadow-[0_20px_48px_rgba(20,23,58,0.14)]"
      >
        <div className="flex flex-row items-center justify-between gap-3">
          <motion.img
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            src="/mamamoola-site-logo.webp"
            alt="Mama Moola"
            className="h-[30px] w-auto block max-w-[60%] object-contain"
          />
          <motion.img
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.18 }}
            whileHover={{ scale: 1.08, rotate: 4 }}
            src="/images/founder-jules-baby.jpg"
            alt="Jules, co-founder of Mama Moola"
            className="w-14 h-14 rounded-full object-cover object-[50%_25%] border-[3px] border-[#C6F24E] block shrink-0 bg-[#B9A6FF] shadow-[0_0_20px_rgba(198,242,78,0.45)]"
          />
        </div>
        <h1 className="font-display-lower m-0 text-[clamp(36px,10.5vw,48px)] leading-[0.98] text-balance flex flex-wrap gap-x-2.5">
          {["something's", "coming", "for", "mums", "and", "money."].map(
            (word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.55,
                  delay: 0.14 + i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={i >= 3 ? "text-[#C6F24E]" : ""}
              >
                {word}
              </motion.span>
            )
          )}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 text-[16px] leading-[1.45] font-medium"
        >
          i&apos;m jules, founder of Myrtle &amp; Maude. after 10 years
          supporting mums through pregnancy wellness, now i&apos;m building the
          money app for mums that i wish i&apos;d had.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 text-[16px] leading-[1.45] font-medium"
        >
          helping you grow your child&apos;s wealth, your family&apos;s wealth,
          and get great discounts when you need them most.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 text-[17px] font-extrabold text-[#C6F24E]"
        >
          be first to see it, and help shape it.
        </motion.p>
      </motion.section>

      {/* Stat Card */}
      <motion.section
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Why this matters"
        className="bg-[#B9A6FF] text-[#14173A] rounded-[32px] py-[18px] px-[22px] flex flex-row items-center gap-4 shadow-[0_14px_32px_rgba(20,23,58,0.08)]"
      >
        <StatCounter target={71} />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 text-[16px] font-bold leading-[1.3]"
        >
          of mums surveyed worried &lsquo;a lot&rsquo; about money during
          pregnancy and maternity leave.
          <small className="block mt-1.5 text-[11px] font-medium text-[#2B2F5C]">
            Source: Maternity Action, &lsquo;A Perfect Storm&rsquo;
          </small>
        </motion.p>
      </motion.section>

      {/* Form or Thank-You Card */}
      {!submitted ? (
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#C6F24E] rounded-[32px] px-[22px] pt-6 pb-[22px] shadow-[0_18px_42px_rgba(20,23,58,0.1)]"
        >
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[18px]">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="first_name"
                className="font-extrabold text-[16px] leading-[1.25] lowercase block"
              >
                first name
              </label>
              <input
                id="first_name"
                type="text"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setErrors((prev) => ({ ...prev, first_name: "" }));
                }}
                autoComplete="given-name"
                className={`w-full h-14 rounded-full border-2 bg-[#FFF6EC] px-[22px] font-sans text-[17px] text-[#14173A] ${
                  errors.first_name
                    ? "border-[#3B4BFF] border-[3px]"
                    : "border-[#14173A]"
                }`}
              />
              {errors.first_name && (
                <p
                  role="alert"
                  className="m-0 self-start bg-[#FFF6EC] text-[#3B4BFF] rounded-[14px] py-1.5 px-3 font-extrabold text-[14px] leading-[1.3]"
                >
                  {errors.first_name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="font-extrabold text-[16px] leading-[1.25] lowercase block"
              >
                email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: "" }));
                }}
                autoComplete="email"
                inputMode="email"
                className={`w-full h-14 rounded-full border-2 bg-[#FFF6EC] px-[22px] font-sans text-[17px] text-[#14173A] ${
                  errors.email
                    ? "border-[#3B4BFF] border-[3px]"
                    : "border-[#14173A]"
                }`}
              />
              {errors.email && (
                <p
                  role="alert"
                  className="m-0 self-start bg-[#FFF6EC] text-[#3B4BFF] rounded-[14px] py-1.5 px-3 font-extrabold text-[14px] leading-[1.3]"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-extrabold text-[16px] leading-[1.25] lowercase block">
                where are you at? pick all that apply.
              </span>
              <div className="flex flex-wrap gap-2" role="group">
                {STAGES.map((st) => {
                  const active = selectedStages.includes(st.value);
                  return (
                    <motion.button
                      key={st.value}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => toggleStage(st.value)}
                      className={`py-2.5 px-4 border-2 rounded-full font-extrabold text-[15px] leading-[1.2] cursor-pointer transition-colors ${
                        active
                          ? "bg-[#14173A] text-[#FFF6EC] border-[#14173A]"
                          : errors.stage
                          ? "bg-[#FFF6EC] text-[#14173A] border-[#3B4BFF]"
                          : "bg-[#FFF6EC] text-[#14173A] border-[#14173A]"
                      }`}
                    >
                      {st.label}
                    </motion.button>
                  );
                })}
              </div>
              {errors.stage && (
                <p
                  role="alert"
                  className="m-0 self-start bg-[#FFF6EC] text-[#3B4BFF] rounded-[14px] py-1.5 px-3 font-extrabold text-[14px] leading-[1.3]"
                >
                  {errors.stage}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="money_worry"
                className="font-extrabold text-[16px] leading-[1.25] lowercase block"
              >
                what&apos;s the one money thing on your mind right now?{" "}
                <span className="font-medium">(optional)</span>
              </label>
              <input
                id="money_worry"
                type="text"
                maxLength={200}
                value={moneyWorry}
                onChange={(e) => setMoneyWorry(e.target.value)}
                placeholder="e.g. surviving on maternity pay"
                className="w-full h-14 rounded-full border-2 border-[#14173A] bg-[#FFF6EC] px-[22px] font-sans text-[17px] text-[#14173A] placeholder:text-[#5B5F86]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-row gap-3 items-start">
                <input
                  id="consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setErrors((prev) => ({ ...prev, consent: "" }));
                  }}
                  className="flex-none w-[26px] h-[26px] mt-[1px] accent-[#14173A] cursor-pointer"
                />
                <label
                  htmlFor="consent"
                  className="text-[15px] font-medium leading-[1.35] cursor-pointer"
                >
                  yes, email me about mama moola. unsubscribe any time.
                </label>
              </div>
              {errors.consent && (
                <p
                  role="alert"
                  className="m-0 self-start bg-[#FFF6EC] text-[#3B4BFF] rounded-[14px] py-1.5 px-3 font-extrabold text-[14px] leading-[1.3]"
                >
                  {errors.consent}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn-awesome w-full h-[62px] rounded-full bg-[#14173A] text-[#FFF6EC] font-sans font-extrabold text-[18px] cursor-pointer"
            >
              join the waiting list
            </button>
            <p className="m-0 text-center text-[14px] font-medium leading-[1.4]">
              no spam. just early news and the odd question from me. jules x
            </p>
          </form>
        </motion.section>
      ) : (
        <motion.section
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          className="bg-[#C6F24E] rounded-[32px] px-[22px] pt-6 pb-[26px] flex flex-col gap-4 items-start shadow-[0_18px_42px_rgba(20,23,58,0.1)]"
        >
          <h2 className="font-display-lower m-0 text-[clamp(44px,13vw,60px)] leading-[0.95]">
            you&apos;re in.
          </h2>
          <p className="m-0 text-[18px] font-bold leading-[1.35]">
            thank you for being one of the first.
          </p>
          <a
            href="https://calendly.com/YOUR-CALENDLY-LINK/15min"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-[#14173A] text-[#FFF6EC] text-center no-underline font-extrabold text-[17px] leading-[1.3] rounded-[28px] py-[18px] px-[22px]"
          >
            want to help shape it? book a 15-minute chat with me
          </a>
          <p className="m-0 text-[16px] font-medium">
            follow along at{" "}
            <a
              href="https://instagram.com/MamaMoola.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold"
            >
              @mamamoola
            </a>
          </p>
        </motion.section>
      )}
    </main>
  );
}

export default function WaitlistPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF6EC]" />}>
      <WaitlistContent />
    </Suspense>
  );
}
