import React from "react";
import { m } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Crosshair,
  Eye,
  FileSearch,
  Lock,
  Radar,
  ShieldCheck,
  Terminal,
} from "lucide-react";

import { config } from "../../constants/config";
import { styles } from "../../constants/styles";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";

type TOperatorCard = {
  side: "red" | "blue";
  kicker: string;
  title: string;
  tagline: string;
  intro: string;
  capabilities: string[];
  outputs: string;
  icon: React.ReactNode;
};

const operatorCards: TOperatorCard[] = [
  {
    side: "red",
    kicker: "Offensive Security · Adversary Simulation",
    title: "Red Team Operations",
    tagline: "“Think like the adversary. Prove what's exploitable.”",
    intro:
      "I emulate real threat actors against authorized scopes — chaining reconnaissance, exploitation and post-exploitation into attacks that prove real business impact.",
    capabilities: [
      "Reconnaissance & attack-surface mapping: OSINT, subdomains, exposed services, leaked credentials",
      "Web, API & business-logic exploitation: OWASP Top 10, auth/session, access control, injection, SSRF",
      "Active Directory & internal attacks: Kerberos abuse, ACLs, trust paths, privilege escalation, lateral movement",
      "Payload craft, C2 & post-exploitation: initial access, persistence, data-exfil simulation, clean-up",
      "AI / LLM red teaming: prompt injection, agent & tool abuse, guardrail bypass, RAG poisoning",
      "Evidence-bound reporting: reproducible PoCs, captured request/response proof, CVSS scoring, prioritized fixes",
    ],
    outputs: "Attack narrative · PoC pack · CVSS findings · Remediation roadmap",
    icon: <Crosshair size={26} />,
  },
  {
    side: "blue",
    kicker: "Defensive Security · Detection & Hardening",
    title: "Blue Team Defense",
    tagline: "“Detect what matters. Harden what's left.”",
    intro:
      "I engineer the defense that makes the next attack fail — turning adversary tradecraft into detection content, zero-trust controls and measurable response capability.",
    capabilities: [
      "Detection engineering & SIEM buildout: high-signal use cases, tuning, false-positive control, ATT&CK coverage maps",
      "Threat hunting & telemetry analysis: endpoint, network, identity, cloud, proxy and application logs",
      "Incident response & DFIR: triage, containment, timeline reconstruction, root-cause analysis, lessons learned",
      "Zero-trust hardening: least privilege, segmentation, egress allowlists, sandboxing, secrets hygiene",
      "Supply-chain & build security: pinned sources, digest pinning, image backdoor audits, upstream drift monitoring",
      "Purple-team validation: retests, detection-gap closure and before/after coverage evidence",
    ],
    outputs: "Detection pack · Hardening baseline · IR playbook · Retest proof",
    icon: <ShieldCheck size={26} />,
  },
];

const accent = {
  red: {
    card: "border-rose-500/25 bg-gradient-to-br from-rose-950/45 via-slate-900/80 to-slate-950 hover:border-rose-400/50 hover:shadow-[0_0_45px_-12px_rgba(244,63,94,0.5)]",
    bar: "from-rose-600 via-red-500 to-amber-400",
    kicker: "border-rose-400/30 bg-rose-500/10 text-rose-200",
    iconBox: "border-rose-400/30 bg-rose-500/10 text-rose-300",
    check: "text-rose-400",
    heading: "group-hover:text-rose-200",
    outputBox: "border-rose-400/20 bg-rose-500/5 text-rose-100/80",
    outputLabel: "text-rose-300",
    glow: "bg-rose-500/10",
  },
  blue: {
    card: "border-cyan-500/25 bg-gradient-to-br from-cyan-950/45 via-slate-900/80 to-slate-950 hover:border-cyan-400/50 hover:shadow-[0_0_45px_-12px_rgba(34,211,238,0.45)]",
    bar: "from-cyan-600 via-sky-500 to-emerald-400",
    kicker: "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
    iconBox: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
    check: "text-cyan-400",
    heading: "group-hover:text-cyan-200",
    outputBox: "border-cyan-400/20 bg-cyan-500/5 text-cyan-100/80",
    outputLabel: "text-cyan-300",
    glow: "bg-cyan-500/10",
  },
} as const;

const lifecycle = [
  {
    step: "01",
    title: "Recon & Scope",
    detail: "OSINT, attack-surface mapping and signed rules of engagement before a single packet moves.",
    icon: Radar,
  },
  {
    step: "02",
    title: "Adversary Simulation",
    detail: "ATT&CK-aligned exploit chains across web, API, identity and AI surfaces — evidence captured at every hop.",
    icon: Crosshair,
  },
  {
    step: "03",
    title: "Detect & Respond",
    detail: "Telemetry review, detection content and incident playbooks built around the exact techniques used.",
    icon: Eye,
  },
  {
    step: "04",
    title: "Harden & Automate",
    detail: "Zero-trust guardrails, least privilege, egress allowlists, supply-chain checks and automated verification.",
    icon: Lock,
  },
  {
    step: "05",
    title: "Report & Retest",
    detail: "Evidence-bound findings, CVSS scoring, remediation roadmap and a purple-team retest that proves closure.",
    icon: FileSearch,
  },
];

const toolkit = [
  "Burp Suite",
  "Nmap",
  "Metasploit",
  "Wireshark",
  "ffuf",
  "Nuclei",
  "SQLMap",
  "Ghidra",
  "Sigma",
  "YARA",
  "MITRE ATT&CK",
  "MITRE D3FEND",
  "OWASP Top 10",
  "Docker",
  "PostgreSQL",
  "PowerShell",
  "Bash",
  "Python",
  "Linux",
  "Git",
];

const SecuritySection = () => {
  return (
    <m.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.08 }}
      id="security"
      className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}
    >
      <span className="hash-span">&nbsp;</span>

      <Header useMotion={true} {...config.sections.security} />
      <p className="text-slate-300/80 mt-2.5 max-w-3xl text-sm leading-relaxed font-light">
        {config.sections.security.content}
      </p>

      {/* Red Team vs Blue Team operator cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {operatorCards.map((card, index) => {
          const a = accent[card.side];
          return (
            <m.article
              key={card.title}
              variants={fadeIn("up", "spring", 0.1 + index * 0.12, 0.7)}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 ${a.card}`}
            >
              <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${a.bar}`} />
              <div
                className={`pointer-events-none absolute -top-24 ${card.side === "red" ? "-left-16" : "-right-16"} h-56 w-56 rounded-full blur-3xl ${a.glow}`}
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider ${a.kicker}`}
                  >
                    {card.kicker}
                  </span>
                  <h3
                    className={`mt-3 text-2xl sm:text-3xl font-bold text-white transition-colors ${a.heading}`}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-mono text-slate-300/90">
                    {card.tagline}
                  </p>
                </div>
                <div
                  className={`flex h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 items-center justify-center rounded-2xl border ${a.iconBox}`}
                >
                  {card.icon}
                </div>
              </div>

              <p className="relative mt-4 text-sm text-slate-300/80 leading-relaxed font-light">
                {card.intro}
              </p>

              <ul className="relative mt-5 space-y-2.5 flex-1">
                {card.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-start gap-2.5 text-[13px] sm:text-sm text-slate-200/85 font-light leading-relaxed"
                  >
                    <CheckCircle2 size={15} className={`${a.check} flex-shrink-0 mt-0.5`} />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`relative mt-6 rounded-xl border px-4 py-3 text-[11px] font-mono leading-relaxed ${a.outputBox}`}
              >
                <span className={`font-semibold uppercase tracking-wider ${a.outputLabel}`}>
                  Outputs:{" "}
                </span>
                {card.outputs}
              </div>
            </m.article>
          );
        })}
      </div>

      {/* Engagement lifecycle */}
      <m.div variants={fadeIn("up", "tween", 0.15, 0.7)} className="mt-14">
        <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-amber-400/80 mb-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400/20" />
          Engagement Lifecycle
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400/20" />
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {lifecycle.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <m.div
                key={phase.step}
                variants={fadeIn("up", "spring", 0.05 * index, 0.55)}
                className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/30 hover:bg-slate-900/90"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold tracking-widest text-amber-400/80">
                    PHASE {phase.step}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-amber-300 transition-colors group-hover:border-amber-400/30">
                    <Icon size={15} />
                  </span>
                </div>
                <h4 className="mt-3 text-sm font-bold text-white">{phase.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300/75 font-light">
                  {phase.detail}
                </p>
              </m.div>
            );
          })}
        </div>
      </m.div>

      {/* Toolkit */}
      <m.div variants={fadeIn("up", "tween", 0.2, 0.7)} className="mt-12">
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 backdrop-blur-xl sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 sm:w-56 flex-shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10 text-amber-300">
              <Terminal size={16} />
            </span>
            <div>
              <p className="text-sm font-bold text-white leading-tight">Operator&apos;s Toolkit</p>
              <p className="text-[10px] font-mono uppercase tracking-wider text-amber-400/80">
                Daily drivers
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {toolkit.map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-slate-700/70 bg-slate-950/60 px-2.5 py-1 text-[11px] font-mono text-slate-300 transition-colors hover:border-amber-400/30 hover:text-amber-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </m.div>

      {/* Rules of engagement strip */}
      <m.div
        variants={fadeIn("up", "tween", 0.25, 0.7)}
        className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-amber-400/20 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-slate-900/80 px-5 py-4 sm:flex-row sm:px-6"
      >
        <p className="flex items-start gap-2.5 text-xs sm:text-sm font-mono text-slate-200 text-left">
          <ShieldCheck size={17} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <span>
            <span className="text-amber-300">Rules of engagement:</span> written authorization
            first. Scope discipline always. Evidence, or it didn&apos;t happen.
          </span>
        </p>
        <a
          href="#contact"
          className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono font-semibold text-amber-300 transition-all hover:border-amber-400/60 hover:bg-amber-500/20 hover:text-amber-200"
        >
          Start a scoped engagement <ArrowRight size={13} />
        </a>
      </m.div>
    </m.section>
  );
};

export default SecuritySection;
