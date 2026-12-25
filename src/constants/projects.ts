import type { TProject } from "../types";

import aidoc from "../assets/aidoc.webp";
import pertamina from "../assets/pertamina.webp";
import jobit from "../assets/jobit.webp";
import tripguide from "../assets/tripguide.webp";
import redops from "../assets/redops.webp";
import dutaEdukasi from "../assets/duta-edukasi.webp";
import agentguardLab from "../assets/agentguard-lab.svg";

export const projects: TProject[] = [
  {
    name: "Aegis Range — Red/Blue Operations Lab",
    eyebrow: "Flagship · Security Engineering",
    featured: true,
    badges: [
      { label: "Red Team", color: "rose" },
      { label: "Blue Team", color: "cyan" },
    ],
    description:
      "LLM-driven red-team engine: planner/workers, disposable Docker workers, egress allowlist, recording MITM proxy, approval queue and budgets — with guarded defaults, a setup bootstrap, PowerShell operator CLI (doctor pre-flight audit, backup/restore, check-upstream drift watch), rules-of-engagement templates and supply-chain/backdoor checks.",
    tags: [
      { name: "Red Team", color: "red-text-gradient" },
      { name: "Blue Team", color: "cyan-text-gradient" },
      { name: "AI Security", color: "orange-text-gradient" },
      { name: "Docker", color: "blue-text-gradient" },
      { name: "Zero Trust", color: "green-text-gradient" },
    ],
    image: redops,
    highlights: [
      "Planner/worker LLM red-team engine: workers run recon and exploit tooling in disposable per-task Docker sandboxes, never on the host.",
      "Egress allowlist + recording MITM proxy: worker traffic stays inside approved scope, and findings are bound to real request/response evidence.",
      "Human-in-the-loop by default: target gate, approval queue for sensitive tool calls, hard token/turn budgets and a quiet/balanced noise governor.",
      "Guarded defaults + setup bootstrap: loopback-only console, required sandbox, generated secrets and a pinned upstream checkout.",
      "PowerShell operator CLI + governance: doctor pre-flight audit, up/down, backup/restore, check-upstream drift watch, rules-of-engagement templates and supply-chain/backdoor checks.",
    ],
    githubLink: "https://github.com/BlackCat-cyber-creator/aegis-range",
  },
  {
    name: "Duta e-dukasi — Open STEM & AI Learning Portal",
    eyebrow: "Flagship · AI Systems & Open Education",
    featured: true,
    badges: [
      { label: "AI & MCP", color: "blue" },
      { label: "Open Education", color: "emerald" },
    ],
    description:
      "Free K-12 Mathematics, Science & Olympiad portal (444 prerendered pages, 191 rubric-graded papers, 2,225 structured solutions) paired with a Socratic Gemini RAG tutor and public read-only MCP Server & OpenAPI 3.1 layer.",
    tags: [
      { name: "React 19", color: "blue-text-gradient" },
      { name: "MCP Server", color: "cyan-text-gradient" },
      { name: "Gemini RAG", color: "green-text-gradient" },
      { name: "Firebase", color: "orange-text-gradient" },
      { name: "SEO / GEO", color: "pink-text-gradient" },
    ],
    image: dutaEdukasi,
    websiteLink: "https://dutaedukasi.vercel.app",
    githubLink: "https://github.com/BlackCat-cyber-creator/duta-edukasi",
    highlights: [
      "Full-stack K-12 STEM platform serving 130+ Kurikulum Merdeka chapters, 36 AMC modules, 191 structured olympiad/exam papers (OSN, AMC, SASMO, IGCSE, TKA), and printable QR-linked A4 worksheets.",
      "Public read-only, student-safe MCP Server (/mcp), REST API (/api/ai/*), OpenAPI 3.1 spec, and llms.txt corpus engineered to expose curriculum and practice stems without leaking answer keys.",
      "Socratic AI Study Assistant on Firebase Auth + Gemini with BM25 content chunk retrieval, thinking-budget guardrails, and sub-second failover.",
      "Static prerendering of 444 HTML + Markdown twins with KaTeX MathML, Knowledge Graph JSON-LD, incremental streaming IndexNow, and offline PWA support.",
    ],
  },
  {
    name: "AgentGuard Lab — LLM Guardrails",
    description:
      "Runnable Python proof of deterministic guardrails for OWASP LLM02 Sensitive Information Disclosure and LLM06 Excessive Agency: synthetic two-tenant tool-calling agent, vulnerable-vs-guarded pytest suite, human approval gates, egress DLP and custom Semgrep rules.",
    tags: [
      { name: "AI Security", color: "orange-text-gradient" },
      { name: "Semgrep", color: "green-text-gradient" },
      { name: "Python", color: "blue-text-gradient" },
      { name: "Guardrails", color: "pink-text-gradient" },
    ],
    image: agentguardLab,
    githubLink: "https://github.com/BlackCat-cyber-creator/agent-guard-lab",
    highlights: [
      "41 passing pytest tests (12 Sensitive Information Disclosure, 18 Excessive Agency, 8 hard negatives, 3 Semgrep checks) run each scenario against an intentionally vulnerable runtime and a guarded runtime — no real secrets, no LLM API keys, no external calls.",
      "Guardrail layer outside the model: tenant-scoped tool calls, recipient allowlist, egress DLP, single-use human approvals bound to exact arguments, tool/side-effect budgets and a secret-free audit log.",
      "4 custom Semgrep rules with annotated positive/negative fixtures (17 ruleid, 16 ok) verified with semgrep test (4/4) plus a 0-finding self-scan of the guarded package; GitHub Actions CI runs the suite.",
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
