import type { TProject } from "../types";

import aidoc from "../assets/aidoc.webp";
import pertamina from "../assets/pertamina.webp";
import jobit from "../assets/jobit.webp";
import tripguide from "../assets/tripguide.webp";
import redops from "../assets/redops.webp";

export const projects: TProject[] = [
  {
    name: "Aegis Range — Red/Blue Operations Lab",
    eyebrow: "Flagship · Security Engineering",
    featured: true,
    description:
      "An LLM-augmented adversary-simulation and defensive-engineering range built on the open-source ARTEX engine (credited upstream). I deployed it from pinned source inside a zero-trust operator wrapper: isolated workers, egress allowlist, recording proxy, human approval gates, budget/noise governors and evidence-bound findings.",
    tags: [
      { name: "Red Team", color: "red-text-gradient" },
      { name: "Blue Team", color: "cyan-text-gradient" },
      { name: "AI Security", color: "orange-text-gradient" },
      { name: "Docker", color: "blue-text-gradient" },
      { name: "Zero Trust", color: "green-text-gradient" },
    ],
    image: redops,
    highlights: [
      "Red team capability: planner and worker agents run recon and exploit tooling inside disposable per-task sandbox containers — read-only root, no database access, no keys and a mandatory egress allowlist proxy.",
      "Evidence-grade proof: a recording MITM proxy binds findings to captured request/response traffic; verified findings require verbatim evidence quotes and are re-checked by a retest agent.",
      "Blue team controls: loopback-only console, sandbox-required posture, encrypted secrets, supply-chain verification (source-pinned release tag, digest-pinned bases, backdoor-indicator audit) and upstream security-drift tracking.",
      "Human-in-the-loop control: target gate, per-action approval queue with recorded decisions, Turbo off, hard token/turn budgets and a noise governor (quiet/balanced) for production-safe pacing.",
      "Operator tooling & governance: PowerShell CLI (doctor audit, health wait, backup/restore, upstream check), authorization/scope/ROE checklist, stop conditions and post-engagement cleanup runbook.",
      "Upstream credit: the engine is open-source ARTEX v0.7.2 (BaaRai/ARTEX, AGPL-3.0). My work is the zero-trust wrapper, hardening, operator tooling and engagement governance built around it.",
    ],
  },
  {
    name: "Pertamina Logistics & Fuel Engine",
    description:
      "A commercial fuel allocation and booking platform with multi-role orchestration (Admin, Staff, Fleet Driver) streamlining depot operations.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Firebase", color: "green-text-gradient" },
      { name: "Tailwind", color: "pink-text-gradient" },
      { name: "CloudAuth", color: "orange-text-gradient" },
    ],
    image: pertamina,
    websiteLink: "https://studio--studio-1002881994-2b7ff.us-central1.hosted.app/",
    githubLink: "https://github.com/BlackCat-cyber-creator",
    highlights: [
      "Role-based authentication architecture with granular security rules",
      "Real-time depot queue status and digital proof-of-refuel verification",
      "Comprehensive dashboard for fleet logs and transaction tracking",
    ],
  },
  {
    name: "AIDOC Diagnostic Intelligence",
    description:
      "AI-powered medical assessment client evaluating user symptoms against clinical datasets to deliver rapid health triage insights.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "AI/LLM", color: "green-text-gradient" },
      { name: "FastAPI", color: "pink-text-gradient" },
      { name: "Tailwind", color: "orange-text-gradient" },
    ],
    image: aidoc,
    websiteLink: "https://studio--aidoc-ze7io.us-central1.hosted.app/",
    githubLink: "https://github.com/BlackCat-cyber-creator",
    highlights: [
      "Interactive conversational symptom questionnaire engine",
      "Instant risk classification and recommended clinical next-steps",
      "End-to-end responsive dark-mode patient interface",
    ],
  },
  {
    name: "Job IT Career Discovery Engine",
    description:
      "Career discovery web application allowing developers to filter jobs by geolocation, verified salary brackets, and tech stacks.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "REST API", color: "green-text-gradient" },
      { name: "SCSS", color: "pink-text-gradient" },
      { name: "RapidAPI", color: "orange-text-gradient" },
    ],
    image: jobit,
    websiteLink: "https://job-it-clone-chi.vercel.app/",
    githubLink: "https://github.com/BlackCat-cyber-creator",
    highlights: [
      "Real-time job aggregation via global developer recruitment APIs",
      "Dynamic salary comparison graphs and contract filter toggles",
      "One-click application redirection with cached search preferences",
    ],
  },
  {
    name: "Trip Guide Global Voyager",
    description:
      "Travel exploration platform enabling voyagers to discover routes, accommodations, and curated local hidden gems worldwide.",
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "Supabase", color: "green-text-gradient" },
      { name: "CSS Modules", color: "pink-text-gradient" },
      { name: "Vercel", color: "orange-text-gradient" },
    ],
    image: tripguide,
    websiteLink: "https://trip-guide-nu.vercel.app/",
    githubLink: "https://github.com/BlackCat-cyber-creator",
    highlights: [
      "Curated travel guides with interactive location bookmarks",
      "Seamless hotel and transport query comparison engine",
      "Server-side rendering for optimal SEO and rapid page loads",
    ],
  },
];
