import { Suspense, lazy, memo, useState, useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";

import { config } from "../../constants/config";
import { styles } from "../../constants/styles";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { usePageVisibility } from "../../hooks/usePageVisibility";
import { CanvasLoadingOverlay } from "../layout/CanvasLoader";

const ShipInBottleCanvas = lazy(() => import("../canvas/ShipInBottleCanvas"));

const badgeStyles = [
  "border-rose-400/30 bg-rose-500/10 text-rose-200",
  "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
  "border-amber-400/30 bg-amber-500/10 text-amber-200",
];

const badgeDots = ["bg-rose-400", "bg-cyan-400", "bg-amber-400"];

const HeroTypewriter = memo(({ active }: { active: boolean }) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!active) return;

    const titles = config.hero.titles;
    const currentTitle = titles[currentTitleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentTitle.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentTitle.slice(0, displayedText.length + 1));
      }, 70);
    } else if (!isDeleting && displayedText.length === currentTitle.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentTitle.slice(0, displayedText.length - 1));
      }, 35);
    } else if (isDeleting && displayedText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      }, 150);
    }

    return () => clearTimeout(timeout);
  }, [active, displayedText, isDeleting, currentTitleIndex]);

  return (
    <div className="flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-semibold text-cyan-300 min-h-[40px] mt-3">
      <ChevronRight size={22} className="text-amber-400 flex-shrink-0" />
      <span className="font-mono">{displayedText}</span>
      <span className="inline-block w-[2px] h-6 bg-cyan-400 animate-pulse ml-0.5" />
    </div>
  );
});

HeroTypewriter.displayName = "HeroTypewriter";

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useIntersectionObserver(sectionRef, true, 0.1);
  const isVisible = usePageVisibility();
  const isHeroActive = isInView && isVisible;

  // Pause video when scrolled out of view or tab hidden to save GPU/CPU video decoder cycles
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHeroActive) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHeroActive]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen mx-auto overflow-hidden bg-slate-950"
      aria-label="Hero section"
    >
      {/* Background video with balanced atmospheric overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-28"
          src="/herobg.webm"
          poster="/herobg-poster.webp"
          preload="metadata"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        {/* Multi-layer cinematic gradient with balanced tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/20 to-transparent" />
      </div>

      {/* Ambient gold glow orb — top left */}
      <div
        className="absolute top-1/4 left-8 w-72 h-72 rounded-full bg-amber-500/5 blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Content — left side */}
      <div
        className={`absolute inset-0 top-[100px] sm:top-[120px] mx-auto max-w-7xl ${styles.paddingX} flex flex-col justify-center items-start z-20 pointer-events-none`}
      >
        <div className="pointer-events-auto max-w-xl lg:max-w-2xl">
          {/* Name heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            Hi, I&apos;m{" "}
            <span className="font-pirata text-5xl sm:text-7xl lg:text-8xl gold-gradient-text tracking-wide">
              {config.hero.name}
            </span>
          </h1>

          {/* Typewriter subtitle */}
          <HeroTypewriter active={isHeroActive} />

          {/* Tagline */}
          <p className="text-slate-300/90 text-sm sm:text-base lg:text-lg leading-relaxed mt-4 font-light max-w-xl">
            {config.hero.tagline}
          </p>

          {/* Operator badges */}
          <div className="mt-4 flex flex-wrap items-center gap-2 pointer-events-auto">
            {config.hero.badges.map((badge, index) => (
              <span
                key={badge}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider backdrop-blur-md ${
                  badgeStyles[index % badgeStyles.length]
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${badgeDots[index % badgeDots.length]}`}
                />
                {badge}
              </span>
            ))}
          </div>

          {/* Primary actions */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 pointer-events-auto">
            <a
              href="#security"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 transition-all hover:bg-amber-400 hover:shadow-gold"
            >
              Enter the War Room <ArrowRight size={15} />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-amber-400/50 hover:text-amber-300"
            >
              View Case Studies
            </a>
          </div>
        </div>
      </div>

      {/* Full-screen 3D Ship in Bottle Canvas */}
      <div className="absolute inset-0 pointer-events-none md:pointer-events-auto z-10">
        <Suspense fallback={<CanvasLoadingOverlay progress={0} className="md:pl-[38%]" />}>
          <ShipInBottleCanvas />
        </Suspense>
      </div>

      {/* Scroll prompt (hidden on short viewports so it never overlaps the hero actions) */}
      <div className="absolute bottom-8 w-full flex justify-center items-center z-20 pointer-events-none [@media(max-height:720px)]:hidden">
        <a
          href="#about"
          className="pointer-events-auto flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-amber-300 transition-colors group"
          aria-label="Scroll to about section"
        >
          <span className="tracking-widest uppercase text-[10px] font-mono">Explore Voyage</span>
          <ArrowDown size={14} className="text-amber-400 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
