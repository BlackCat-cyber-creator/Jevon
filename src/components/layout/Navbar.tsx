import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { styles } from "../../constants/styles";
import { navLinks } from "../../constants";
import { config } from "../../constants/config";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "../atoms/Icons";

/** Reference line (px from the viewport top, just below the fixed navbar) used to pick the section in view. */
const SPY_LINE = 140;
/** `.hash-span` pulls every section up by 90px, so its visible content starts 90px below its border-box top. */
const HASH_SPAN_OFFSET = 90;
/** How long after the last scroll event a (smooth) scroll is considered settled. */
const SCROLL_SETTLE_MS = 140;
/** Safety net: release a clicked-link lock if no scroll event fires (e.g. the target is already in view). */
const CLICK_LOCK_FALLBACK_MS = 1800;

/**
 * Scroll-spy based on real scroll geometry rather than IntersectionObserver ratios:
 * tall sections (Proof, Arsenal) can never reach an observer threshold inside a
 * narrow rootMargin band, which previously left the underline stuck on the last
 * short section ("Hail Captain"). Geometry works for sections of any height.
 */
const getActiveSectionId = (): string => {
  const doc = document.documentElement;
  const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;

  if (atBottom) {
    // Short trailing sections may never reach the reference line, so pin the last
    // nav section that actually exists in the DOM.
    for (let i = navLinks.length - 1; i >= 0; i -= 1) {
      if (document.getElementById(navLinks[i].id)) return navLinks[i].id;
    }
    return "";
  }

  let current = "";
  for (const link of navLinks) {
    const section = document.getElementById(link.id);
    if (!section) continue;
    const contentTop = section.getBoundingClientRect().top + HASH_SPAN_OFFSET;
    if (contentTop <= SPY_LINE) current = link.id;
  }
  return current;
};

const Navbar = () => {
  const [active, setActive] = useState<string>(() =>
    typeof window !== "undefined" ? getActiveSectionId() : ""
  );
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 40 : false
  );

  // While a nav link's smooth scroll is in flight, keep that link highlighted
  // instead of flickering through every section it passes.
  const clickLockRef = useRef<string | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const syncActive = useCallback(() => {
    const next = getActiveSectionId();
    setActive((prev) => (prev === next ? prev : next));
  }, []);

  const releaseClickLock = useCallback(
    (resync: boolean) => {
      clickLockRef.current = null;
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      if (resync) syncActive();
    },
    [syncActive]
  );

  const handleNavClick = (id: string) => {
    // Highlight the clicked link immediately; the browser performs the native
    // anchor scroll (honouring `scroll-behavior` and `prefers-reduced-motion`).
    clickLockRef.current = id;
    setActive(id);
    setToggle(false);

    if (settleTimerRef.current) {
      clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    fallbackTimerRef.current = setTimeout(() => releaseClickLock(true), CLICK_LOCK_FALLBACK_MS);
  };

  useEffect(() => {
    let isScrolled = window.scrollY > 40;
    let rafId = 0;

    const handleScroll = () => {
      const shouldBeScrolled = window.scrollY > 40;
      if (isScrolled !== shouldBeScrolled) {
        isScrolled = shouldBeScrolled;
        setScrolled(shouldBeScrolled);
      }

      if (clickLockRef.current) {
        // Smooth scroll in progress: keep the clicked link pinned and re-sync
        // with the real scroll position once scrolling settles.
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(() => releaseClickLock(true), SCROLL_SETTLE_MS);
        return;
      }

      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncActive();
      });
    };

    const handleResize = () => {
      if (clickLockRef.current) return;
      syncActive();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    // Lazy sections (e.g. #contact) and hash jumps settle after mount; re-sync once.
    const mountSyncTimer = window.setTimeout(() => {
      if (!clickLockRef.current) syncActive();
    }, 350);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(mountSyncTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    };
  }, [releaseClickLock, syncActive]);

  useEffect(() => {
    if (!toggle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setToggle(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  return (
    <nav
      className={`${styles.paddingX} fixed top-0 z-50 flex w-full items-center py-4 sm:py-5 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/50"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            releaseClickLock(false);
            setActive("");
            setToggle(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 sm:gap-3 group max-w-[75%] sm:max-w-none"
          aria-label="Back to top"
        >
          <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-slate-800 border border-amber-400/30 p-1.5 sm:p-2 shadow-sm group-hover:border-amber-400 group-hover:shadow-gold transition-all duration-300 flex-shrink-0">
            <img src="/logo.webp" alt="Cap'n J logo" className="h-full w-full object-contain" />
          </div>
          <span className="font-pirata text-xl sm:text-2xl tracking-wide text-white group-hover:text-amber-300 transition-colors truncate">
            Cap&apos;n J&apos;s Treasure Map
          </span>
        </a>

        {/* Desktop Navigation & Social Links */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          <ul className="list-none flex flex-row gap-4 lg:gap-8">
            {navLinks.map((nav) => {
              const isActive = active === nav.id;
              return (
                <li
                  key={nav.id}
                  className={`relative text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-amber-300 font-semibold" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <a
                    href={`#${nav.id}`}
                    onClick={() => handleNavClick(nav.id)}
                    aria-current={isActive ? "location" : undefined}
                    className="py-1 block"
                  >
                    {nav.title}
                  </a>
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-amber-400 rounded-full" />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={config.html.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex items-center justify-center h-9 w-9 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-amber-400/40 hover:text-amber-300 transition-all"
            >
              <GithubIcon size={16} />
            </a>

            <a
              href={config.html.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex items-center justify-center h-9 w-9 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-sky-400/40 hover:text-sky-400 transition-all"
            >
              <LinkedinIcon size={16} />
            </a>

            <a
              href={config.html.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="flex items-center justify-center h-9 w-9 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-pink-500/40 hover:text-pink-400 transition-all"
            >
              <InstagramIcon size={16} />
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setToggle((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={toggle}
            className="relative z-50 p-2 rounded-xl border border-slate-800 bg-slate-900/90 text-white hover:border-amber-400/30 transition-colors"
          >
            {toggle ? <X size={20} /> : <Menu size={20} />}
          </button>

          {toggle && (
            <>
              {/* Dim Backdrop Overlay */}
              <div
                className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
                onClick={() => setToggle(false)}
                aria-hidden="true"
              />
              {/* Solid High-Contrast Mobile Drawer */}
              <div className="fixed inset-x-4 top-16 sm:top-20 z-50 rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl p-5 flex flex-col gap-3">
                <ul className="flex flex-col gap-1">
                  {navLinks.map((nav) => (
                    <li
                      key={nav.id}
                      className={`rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        active === nav.id
                          ? "bg-amber-500/15 text-amber-300 font-semibold border border-amber-400/25"
                          : "text-slate-200 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <a
                        href={`#${nav.id}`}
                        onClick={() => handleNavClick(nav.id)}
                        aria-current={active === nav.id ? "location" : undefined}
                        className="block"
                      >
                        {nav.title}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                  <a
                    href={config.html.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 flex items-center gap-1.5 hover:text-amber-300 transition-colors"
                  >
                    <GithubIcon size={14} /> GitHub
                  </a>
                  <a
                    href={config.html.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 flex items-center gap-1.5 hover:text-sky-300 transition-colors"
                  >
                    <LinkedinIcon size={14} /> LinkedIn
                  </a>
                  <a
                    href={config.html.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-400 flex items-center gap-1.5 hover:text-pink-300 transition-colors"
                  >
                    <InstagramIcon size={14} /> Instagram
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
