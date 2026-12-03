import { GsapScrollText } from "./components/GsapScrollText";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { GuardianCircleVisual } from "./components/GuardianCircleVisual";
import { HeroPhone3D } from "./components/HeroPhone3D";
import { HeroText } from "./components/HeroText";
import { MotionReveal } from "./components/MotionReveal";
import { PlanningShowcase3D } from "./components/PlanningShowcase3D";
import { WealthCalculator } from "./components/WealthCalculator";
import { WaitlistForm } from "./components/WaitlistForm";

const JOIN_URL = "/waitlist";

export default function Home() {
  return (
    <main>
      <ScrollProgressBar />
      <GsapScrollText />
      {/* Hero Section */}
      <section className="flex flex-col items-center px-4 sm:px-8 bg-[#3B4BFF] text-[#FFF6EC] pb-16 sm:pb-24">
        <div className="w-full max-w-[1200px] flex flex-col gap-10 sm:gap-16">
          <nav className="flex flex-row flex-wrap gap-3 sm:gap-4 items-center justify-between pt-6 sm:pt-8">
            <div className="inline-flex items-center rounded-full bg-[#FFF6EC] px-4 sm:px-5 py-2 sm:py-2.5 shadow-[0_8px_24px_rgba(20,23,58,0.18)]">
              <img
                src="/mamamoola-site-logo.webp"
                alt="Mama Moola"
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <a
              href={JOIN_URL}
              className="hero-btn btn-awesome inline-block bg-[#C6F24E] text-[#14173A] font-extrabold no-underline rounded-full text-[14px] sm:text-[16px] py-[12px] sm:py-[14px] px-[20px] sm:px-[26px]"
            >
              Join the waiting list
            </a>
          </nav>

          <div className="flex flex-row flex-wrap gap-10 sm:gap-14 items-center">
            <HeroText />

            <div className="flex-[1_1_400px] min-w-0 relative flex flex-row justify-center pb-10 sm:pb-12 pl-12 sm:pl-28">
              <div className="pointer-events-none absolute -inset-4 rounded-[64px] bg-[#C6F24E]/15 blur-2xl" />
              <img
                src="/images/hero-mum-baby.jpg"
                alt="A mum on her laptop with her baby"
                className="hero-photo-reveal relative w-full max-w-[520px] h-[360px] sm:h-[460px] md:h-[560px] object-cover rounded-[32px] sm:rounded-[48px] shadow-2xl"
              />
              <div className="absolute -left-1 sm:-left-6 bottom-0 z-10">
                <HeroPhone3D />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Planning Section */}
      <section className="flex flex-col items-center px-4 sm:px-8 pt-12 sm:pt-16 pb-2">
        <div className="w-full max-w-[1200px] flex flex-col gap-6">
          <div className="flex flex-col gap-5">
            <MotionReveal variant="fade-up" className="flex flex-col gap-4 items-start">
              <h2 data-gsap-heading className="font-display-lower m-0 text-[clamp(34px,4.2vw,60px)] leading-none text-balance text-[#14173A] md:whitespace-nowrap">
                Start planning before baby arrives.
              </h2>
              <p data-gsap-subtext className="m-0 text-[22px] leading-[1.35] font-medium text-[#2B2F5C]">
                From as early as 5 weeks pregnant.
              </p>
            </MotionReveal>

            <MotionReveal variant="fade-up" delay={0.12} className="pt-4 w-full">
              <PlanningShowcase3D />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Guardian Circle Section */}
      <section className="flex flex-col items-center px-4 sm:px-8 pt-12 sm:pt-[72px] pb-0">
        <MotionReveal
          variant="fade-up"
          className="w-full max-w-[1200px] bg-[#C6F24E] text-[#14173A] rounded-[32px] sm:rounded-[56px] border-2 border-[#14173A]/10 shadow-[0_24px_60px_rgba(20,23,58,0.12)] flex flex-row flex-wrap overflow-hidden items-center"
        >
          <div className="flex-[1_1_420px] min-w-0 p-[clamp(28px,4vw,48px)] flex flex-col gap-5 justify-center items-start">
            <h2 data-gsap-heading className="font-display-lower m-0 text-[clamp(36px,4.5vw,68px)] leading-[0.98]">
              Your
              <br />
              <span className="whitespace-nowrap">Guardian Circle</span>
            </h2>
            <p data-gsap-subtext className="m-0 text-[22px] leading-[1.35] font-medium max-w-[480px]">
              You set up pots for what you actually need. Family and friends give
              towards them. The Guardian Circle doesn&rsquo;t need the app, just
              an invite link.
            </p>
            <a
              href={JOIN_URL}
              className="btn-awesome inline-block bg-[#3B4BFF] text-[#FFF6EC] font-extrabold no-underline rounded-full text-[18px] py-[18px] px-7 whitespace-nowrap"
            >
              Join the waiting list
            </a>
          </div>

          <MotionReveal
            variant="fade-left"
            delay={0.15}
            className="flex-[1_1_420px] min-w-0 flex justify-center py-[clamp(24px,3vw,40px)] px-[clamp(16px,3vw,40px)]"
          >
            <GuardianCircleVisual />
          </MotionReveal>
        </MotionReveal>
      </section>

      {/* Child's Wealth Calculator Section */}
      <section className="flex flex-col items-center px-4 sm:px-8 py-12 sm:py-[72px]">
        <MotionReveal
          variant="fade-up"
          className="w-full max-w-[1200px] bg-[#3B4BFF] text-[#FFF6EC] rounded-[32px] sm:rounded-[56px] flex flex-row flex-wrap overflow-hidden"
        >
          <MotionReveal
            variant="fade-right"
            delay={0.1}
            className="flex-[1_1_420px] min-w-0 p-[clamp(32px,5vw,64px)] flex flex-col gap-6 justify-center items-start"
          >
            <h2 data-gsap-heading className="font-display-lower m-0 text-[clamp(40px,5vw,72px)] leading-[0.98]">
              Your
              <br />
              child&rsquo;s wealth
            </h2>
            <p data-gsap-subtext className="m-0 text-[22px] leading-[1.35] font-medium">
              Contributions from family add up and grow for years. See what your
              child&rsquo;s wealth could grow to.
            </p>
            <a
              href={JOIN_URL}
              className="hero-btn btn-awesome inline-block bg-[#C6F24E] text-[#14173A] font-extrabold no-underline rounded-full text-[18px] py-[18px] px-7 whitespace-nowrap"
            >
              Join the waiting list
            </a>
          </MotionReveal>

          <MotionReveal
            variant="fade-left"
            delay={0.18}
            className="flex-[1_1_440px] min-w-0 p-[clamp(12px,2vw,24px)] flex items-center"
          >
            <WealthCalculator />
          </MotionReveal>
        </MotionReveal>
      </section>

      {/* From Our Founder Section */}
      <section className="flex flex-col items-center px-4 sm:px-8 bg-[#3B4BFF] py-12 sm:py-14">
        <div className="w-full max-w-[1100px] flex flex-col gap-8 text-[#FFF6EC]">
          <div className="flex flex-row flex-wrap gap-y-8 gap-x-12 items-center">
            <MotionReveal variant="zoom-in" delay={0.05} className="flex-[0_1_340px] w-full max-w-[340px]">
              <img
                src="/images/founder-jules-baby.jpg"
                alt="Founder of Mama Moola with her baby"
                className="w-full aspect-4/5 object-cover object-[50%_25%] rounded-[36px] block ring-2 ring-[#FFF6EC]/15 shadow-[0_24px_54px_rgba(20,23,58,0.35)] transition-transform duration-700 hover:scale-[1.03]"
              />
            </MotionReveal>
            <MotionReveal variant="fade-up" delay={0.12} className="flex-[1_1_420px] min-w-0 flex flex-col gap-5 items-start">
              <h2 data-gsap-heading className="font-display-lower m-0 text-[clamp(44px,6vw,84px)] leading-[0.98] text-[#C6F24E]">
                From our founder
              </h2>
              <p data-gsap-subtext className="font-display-lower m-0 text-[clamp(24px,2.8vw,36px)] leading-[1.1] text-balance border-l-4 border-[#C6F24E] pl-4">
                &ldquo;On maternity leave I felt financially disempowered&rdquo;
              </p>
              <p data-gsap-subtext className="m-0 text-[19px] leading-[1.5] font-medium max-w-[560px]">
                Having a baby was one of the biggest changes of my life. I was
                overwhelmed, and money added to the strain. Family and friends
                gave so generously, but not always what we needed. So I&rsquo;m
                building the money app I wish I&rsquo;d had: a better way for
                family to give, and for mums to feel in control.
              </p>
              <span className="text-[17px] font-bold">Jules, co-founder</span>
            </MotionReveal>
          </div>

          <div className="flex flex-row flex-wrap gap-5">
            <MotionReveal
              variant="fade-up"
              delay={0.1}
              className="flex-[1_1_320px] min-w-0 rounded-[32px] py-6 px-7 bg-[#14173A] border border-white/15 text-[#FFF6EC] flex flex-col justify-center gap-2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(20,23,58,0.4)]"
            >
              <span className="self-start rounded-full bg-[#C6F24E]/15 text-[#C6F24E] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em]">
                Accelerator
              </span>
              <span className="font-display-lower text-[clamp(20px,2.1vw,28px)] leading-[1.1] text-[#C6F24E]">
                Barclays Eagle Labs
              </span>
              <span className="text-[17px] font-bold leading-[1.3]">
                Female Founder Accelerator, 2026
              </span>
            </MotionReveal>
            <MotionReveal
              variant="fade-up"
              delay={0.22}
              className="flex-[1_1_320px] min-w-0 rounded-[32px] py-6 px-7 bg-[#C6F24E] border border-[#14173A]/10 text-[#14173A] flex flex-col justify-center gap-2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(20,23,58,0.3)]"
            >
              <span className="self-start rounded-full bg-[#14173A]/10 text-[#14173A] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em]">
                Trusted since 2016
              </span>
              <span className="font-display-lower text-[clamp(20px,2.1vw,28px)] leading-[1.1] normal-case! text-balance">
                250,000+ mothers supported since 2016
              </span>
              <span className="text-[14px] mt-0 opacity-90 text-balance font-bold leading-[1.3]">
                Brought to you by the founders of pregnancy wellness brand Myrtle
                &amp; Maude
              </span>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Join Waitlist Section */}
      <section
        id="join"
        className="flex flex-col items-center px-4 sm:px-8 pt-12 sm:pt-[88px] pb-16 sm:pb-[112px]"
      >
        <MotionReveal
          variant="fade-up"
          className="w-full max-w-[1200px] bg-[#C6F24E] rounded-[32px] sm:rounded-[56px] border-2 border-[#14173A]/10 shadow-[0_24px_60px_rgba(20,23,58,0.12)] flex flex-row flex-wrap overflow-hidden"
        >
          <div className="flex-[1_1_420px] min-w-0 p-6 sm:p-16 flex flex-col gap-5 sm:gap-6 justify-center">
            <h2 data-gsap-heading className="font-display-lower m-0 text-[clamp(40px,5vw,72px)] leading-[0.98]">
              Be first to know.
            </h2>
            <p data-gsap-subtext className="m-0 text-[22px] leading-[1.35] font-medium">
              Join the waiting list and we&apos;ll tell you the moment we open.
            </p>
            <WaitlistForm />
            <p className="m-0 text-[16px] font-medium">
              No spam – unsubscribe anytime
            </p>
          </div>
          <div className="flex-[1_1_360px] min-w-0 min-h-[260px] sm:min-h-[420px] flex overflow-hidden">
            <img
              src="/images/join-dad-child.jpg"
              alt="A child on their dad's shoulders"
              className="w-full h-full object-cover object-[70%_50%] transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </MotionReveal>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center px-4 sm:px-8 bg-[#14173A] text-[#FFF6EC] pt-12 sm:pt-16 pb-10">
        <MotionReveal
          variant="fade-up"
          className="w-full max-w-[1200px] flex flex-col gap-10"
        >
          <div className="flex flex-row flex-wrap gap-8 items-center justify-between">
            <div className="flex flex-col gap-3 items-start">
              <div className="inline-flex items-center rounded-full bg-[#FFF6EC] px-5 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-105">
                <img
                  src="/mamamoola-site-logo.webp"
                  alt="Mama Moola"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="m-0 text-[15px] font-medium text-[#FFF6EC]/75">
                Maternity, Money, Made simple.
              </p>
            </div>

            <div className="flex flex-row flex-wrap items-center gap-4">
              <a
                href="#join"
                className="no-underline rounded-full border border-[#FFF6EC]/25 px-5 py-2.5 text-[15px] font-bold text-[#FFF6EC] hover:border-[#C6F24E] hover:text-[#C6F24E] transition-colors"
              >
                Join waiting list
              </a>
              <a
                href="https://instagram.com/MamaMoola.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mama Moola on Instagram"
                className="no-underline inline-flex items-center gap-2.5 rounded-full bg-[#FFF6EC]/10 px-5 py-2.5 text-[15px] font-bold text-[#FFF6EC] hover:bg-[#C6F24E] hover:text-[#14173A] transition-all"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
                </svg>
                <span>@MamaMoola.app</span>
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-row flex-wrap gap-4 items-center justify-between text-[13px] font-medium text-[#FFF6EC]/60">
            <span>&copy; 2026 Mama Moola. All rights reserved.</span>
            <span>Investments can go down as well as up. Capital at risk.</span>
          </div>
        </MotionReveal>
      </footer>
    </main>
  );
}
