import { m } from "framer-motion";
import { Award, BadgeCheck, ExternalLink } from "lucide-react";

import { config } from "../../constants/config";
import { credentials } from "../../constants/credentials";
import { styles } from "../../constants/styles";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";

/**
 * Renders earned certifications from `src/constants/credentials.ts`.
 * The section stays hidden until at least one verified credential is added.
 */
const CredentialsSection = () => {
  if (credentials.length === 0) return null;

  return (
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

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {credentials.map((credential, index) => (
          <m.a
            key={`${credential.name}-${credential.issuer}`}
            href={credential.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            variants={fadeIn("up", "spring", 0.08 * index, 0.6)}
            className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/40 hover:bg-slate-900/90 hover:shadow-gold-glow"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10 text-amber-300">
                  <BadgeCheck size={19} />
                </span>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-300">
                  Verified · {credential.issued}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold leading-snug text-white transition-colors group-hover:text-amber-300">
                {credential.name}
              </h3>
              <p className="mt-1 text-xs font-mono text-cyan-300/90">{credential.issuer}</p>
              {credential.summary && (
                <p className="mt-2.5 text-xs sm:text-sm font-light leading-relaxed text-slate-300/80">
                  {credential.summary}
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] font-mono">
              <span className="text-slate-400">
                {credential.credentialId ? `ID ${credential.credentialId}` : "Public verification"}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300/90 group-hover:text-amber-200">
                Verify <ExternalLink size={11} />
              </span>
            </div>
          </m.a>
        ))}
      </div>
    </m.section>
  );
};

export default CredentialsSection;
