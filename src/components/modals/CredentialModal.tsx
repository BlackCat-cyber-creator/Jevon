import React, { useEffect, useRef } from "react";
import { m } from "framer-motion";
import { BadgeCheck, ExternalLink, X } from "lucide-react";

import type { TCredential } from "../../constants/credentials";

interface ICredentialModalProps {
  credential: TCredential;
  onClose: () => void;
}

const getVerifyLabel = (verifyUrl: string) => {
  try {
    const host = new URL(verifyUrl).hostname.replace(/^www\./i, "").toLowerCase();
    if (host === "credly.com" || host.endsWith(".credly.com")) return "Verify on Credly";
    const brand = host.split(".")[0];
    return brand ? `Verify on ${brand.charAt(0).toUpperCase()}${brand.slice(1)}` : "Verify credential";
  } catch {
    return "Verify credential";
  }
};

const CredentialModal: React.FC<ICredentialModalProps> = ({ credential, onClose }) => {
  const { name, issuer, issued, credentialId, verifyUrl, summary } = credential;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="credential-modal-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" aria-hidden="true" />

      {/* Modal panel */}
      <m.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative border-b border-slate-800 bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-900 px-6 pb-5 pt-6">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/80 text-slate-300 transition-all hover:border-slate-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <X size={15} />
          </button>

          <div className="flex items-start gap-3 pr-10">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-300">
              <BadgeCheck size={21} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-amber-400">
                Verified Credential
              </p>
              <h3
                id="credential-modal-title"
                className="mt-1 text-lg font-bold leading-snug text-white sm:text-xl"
              >
                {name}
              </h3>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-300">
              <BadgeCheck size={11} /> Verified
            </span>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-500/5 px-2.5 py-0.5 text-[10px] font-mono text-cyan-300/90">
              {issuer}
            </span>
          </div>

          {summary && (
            <p className="mt-4 text-sm font-light leading-relaxed text-slate-300/85">{summary}</p>
          )}

          <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4 sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                Issuer
              </dt>
              <dd className="mt-1 text-xs font-medium text-slate-200">{issuer}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                Issued
              </dt>
              <dd className="mt-1 text-xs font-medium text-slate-200">{issued}</dd>
            </div>
            <div className="min-w-0 sm:col-span-2">
              <dt className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                Credential ID
              </dt>
              <dd className="mt-1 break-all font-mono text-xs text-slate-200">
                {credentialId ?? "Public verification"}
              </dd>
            </div>
          </dl>

          {/* Action buttons */}
          <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-slate-800 pt-4 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-medium text-slate-300 transition-all hover:border-slate-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Close
            </button>
            <a
              href={verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <ExternalLink size={13} /> {getVerifyLabel(verifyUrl)}
            </a>
          </div>
        </div>
      </m.div>
    </m.div>
  );
};

export default CredentialModal;
