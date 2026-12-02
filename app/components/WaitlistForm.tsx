"use client";

import { useState } from "react";

const SIGNUP_URL = "/waitlist";

function buildJoinUrl(email: string) {
  const params = new URLSearchParams();
  const trimmed = email.trim();
  if (trimmed) {
    params.set("email", trimmed);
  }
  if (typeof window !== "undefined") {
    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (key.startsWith("utm_") && value) {
        params.set(key, value);
      }
    });
  }
  const qs = params.toString();
  return qs ? `${SIGNUP_URL}?${qs}` : SIGNUP_URL;
}

export function WaitlistForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildJoinUrl(email);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-row flex-wrap gap-3">
      <label htmlFor="email" className="sr-only">
        Email address
      </label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your email"
        className="flex-[1_1_220px] min-w-0 h-[60px] rounded-full border-2 border-[#14173A] bg-[#FFF6EC] px-6 font-sans text-[18px] text-[#14173A] placeholder:text-[#14173A]/50"
      />
      <button
        type="submit"
        className="btn-awesome inline-flex items-center justify-center h-[60px] rounded-full bg-[#14173A] text-[#FFF6EC] font-sans font-extrabold text-[18px] px-8 cursor-pointer whitespace-nowrap"
      >
        Join the waiting list
      </button>
    </form>
  );
}
