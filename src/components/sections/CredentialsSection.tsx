import { useCallback, useRef, useState } from "react";
import { AnimatePresence, m, type Transition } from "framer-motion";
import { Award, BadgeCheck, ChevronDown, ChevronRight } from "lucide-react";

import { config } from "../../constants/config";
import { credentials, type TCredential } from "../../constants/credentials";
import { styles } from "../../constants/styles";
import { Header } from "../atoms/Header";
import CredentialModal from "../modals/CredentialModal";
import { fadeIn } from "../../utils/motion";

/** Advanced credentials shown by default (entries stay ordered advanced → foundational). */
const INITIAL_VISIBLE_COUNT = 6;

const expandTransition: Transition = {
  height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  opacity: { duration: 0.25, ease: "easeOut" },
};

/**
 * Renders earned certifications from `src/constants/credentials.ts` as compact,
 * clickable badges (mirroring the Heists cards). The top 6 advanced credentials
 * are shown by default and the remaining foundational badges expand/collapse
 * behind a toggle. Clicking a badge opens a detail modal with the full summary
 * and the issuer's public verification link.
 * The section stays hidden until at least one verified credential is added.
 */
const CredentialsSection = () => {
  const [selectedCredential, setSelectedCredential] = useState<TCredential | null>(null);
  const [showAll, setShowAll] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openCredential = useCallback((credential: TCredential, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelectedCredential(credential);
  }, []);

  const closeCredential = useCallback(() => {
    setSelectedCredential(null);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  const toggleShowAll = useCallback(() => {
    setShowAll((prev) => !prev);
  }, []);

  if (credentials.length === 0) return null;

  const totalCount = credentials.length;
  const primaryCredentials = credentials.slice(0, INITIAL_VISIBLE_COUNT);
  const extraCredentials = credentials.slice(INITIAL_VISIBLE_COUNT);
  const primaryCount = primaryCredentials.length;
  const hasExtraCredentials = extraCredentials.length > 0;
  const isExpanded = showAll && hasExtraCredentials;

  const countDetail = !hasExtraCredentials
    ? `all ${totalCount} shown`
    : isExpanded
      ? `showing all ${totalCount}`
      : `${primaryCount} shown`;

  const helperText = hasExtraCredentials
    ? `Ordered advanced → foundational · ${
        isExpanded ? `showing all ${totalCount}` : `top ${primaryCount} shown`
      } · click any badge for details & verification`
    : "Ordered advanced → foundational · click any badge for details & verification";

  const renderCredentialCard = (credential: TCredential, index: number, isExtra = false) => {
    const reveal = isExtra
      ? {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: Math.min(index * 0.03, 0.3), ease: "easeOut" as const },
        }
      : {
          variants: fadeIn("up", "spring", Math.min(index * 0.03, 0.35), 0.5),
        };

    return (
      <m.button
        key={`${credential.name}-${credential.issuer}`}
        type="button"
        {...reveal}
        onClick={(e) => openCredential(credential, e.currentTarget)}
        aria-label={`View details for ${credential.name}, issued by ${credential.issuer}`}
        className="group flex w-full items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-3 text-left transition-all duration-300 hover:border-amber-400/40 hover:bg-slate-900/90 hover:shadow-gold-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
      >
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-500/10 text-amber-300 transition-colors group-hover:border-amber-400/50 group-hover:text-amber-200">
          <BadgeCheck size={17} />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-sm font-semibold leading-snug text-white transition-colors group-hover:text-amber-300">
              {credential.name}
            </span>
            <span className="inline-flex flex-shrink-0 items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider text-emerald-300">
              Verified
            </span>
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[11px] font-mono text-cyan-300/90">
            <span className="truncate">{credential.issuer}</span>
            <span className="flex-shrink-0 text-slate-600" aria-hidden="true">
              &middot;
            </span>
            <span className="flex-shrink-0 text-slate-400">{credential.issued}</span>
          </span>
        </span>

        <ChevronRight
          size={15}
          aria-hidden="true"
          className="flex-shrink-0 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-amber-300"
        />
      </m.button>
    );
  };

  return (
    <>
      <m.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        id="credentials"
        className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}
      >
        <span className="hash-span">&nbsp;</span>

        <Header useMotion={true} {...config.sections.credentials} icon={<Award size={13} className="text-amber-400" />} />
        <p className="text-slate-300/80 mt-2.5 max-w-2xl text-sm leading-relaxed font-light">
          {config.sections.credentials.content}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/60 px-2.5 py-1">
            <BadgeCheck size={12} className="text-emerald-400" />
            {totalCount} verified credentials
            <span className="text-slate-600" aria-hidden="true">
              &middot;
            </span>
            <span className={isExpanded || !hasExtraCredentials ? "text-emerald-300" : "text-amber-300/90"}>
              {countDetail}
            </span>
          </span>
          <span className="text-slate-500">{helperText}</span>
        </div>

        <div id="credentials-grid" className="mt-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {primaryCredentials.map((credential, index) => renderCredentialCard(credential, index))}
          </div>

          <AnimatePresence initial={false}>
            {isExpanded && extraCredentials.length > 0 && (
              <m.div
                key="extra-credentials"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={expandTransition}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-3">
                  {extraCredentials.map((credential, index) =>
                    renderCredentialCard(credential, index, true)
                  )}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {hasExtraCredentials && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={toggleShowAll}
              aria-expanded={isExpanded}
              aria-controls="credentials-grid"
              className="group inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-slate-900/70 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300 transition-all duration-300 hover:border-amber-400/60 hover:bg-slate-900 hover:text-amber-200 hover:shadow-gold-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`flex-shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-180" : "group-hover:translate-y-0.5"}`}
              />
              {isExpanded ? `Show ${primaryCount} advanced only` : `Show all ${totalCount} credentials`}
            </button>
          </div>
        )}
      </m.section>

      {/* Modal portal with proper AnimatePresence exit animations */}
      <AnimatePresence>
        {selectedCredential && (
          <CredentialModal
            key={selectedCredential.credentialId ?? selectedCredential.name}
            credential={selectedCredential}
            onClose={closeCredential}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default CredentialsSection;
