import type { TService } from "../types";

import web from "../assets/web.webp";
import mobile from "../assets/mobile.webp";
import backend from "../assets/backend.webp";
import creator from "../assets/creator.webp";
import redteam from "../assets/redteam.webp";
import blueteam from "../assets/blueteam.webp";

const services: TService[] = [
  {
    title: "Red Team Operations",
    icon: redteam,
    subtitle: "Adversary Simulation & Exploitation",
    description:
      "Authorized adversary simulation that operates like a real threat actor: attack-surface recon, exploit chains, privilege escalation, lateral movement and AI/LLM red teaming — every finding proven with reproducible evidence, never guesswork.",
    skills: [
      "Recon & OSINT",
      "Web / API Exploitation",
      "Active Directory",
      "C2 & Post-Exploitation",
      "MITRE ATT&CK",
      "LLM / Agent Red Teaming",
    ],
  },
  {
    title: "Blue Team Defense",
    icon: blueteam,
    subtitle: "Detection, Hardening & Response",
    description:
      "Defensive engineering that turns every red-team finding into durable detection: SIEM use cases, threat hunting, incident response, zero-trust hardening and supply-chain verification that holds under real pressure.",
    skills: [
      "SIEM & Detection Engineering",
      "Threat Hunting & DFIR",
      "Incident Response",
      "Zero-Trust Hardening",
      "Supply-Chain Security",
      "Sigma / YARA · MITRE D3FEND",
    ],
  },
  {
    title: "AI Agents & LLM Systems",
    icon: creator,
    subtitle: "Autonomous Agents & MCP",
    description:
      "Architecting autonomous multi-agent workflows, MCP servers, tool-calling pipelines, RAG retrieval systems, and multimodal LLM applications.",
    skills: [
      "AI Agents",
      "MCP & Tool Calling",
      "LangGraph / CrewAI",
      "RAG & Vector DBs",
      "Gemini / OpenAI / Claude",
      "Evals & Guardrails",
    ],
  },
  {
    title: "Frontend & 3D Web",
    icon: web,
    subtitle: "Spatial UI & Modern React",
    description:
      "Building cinematic, responsive, and accessible interfaces with React 19, Next.js, Three.js/R3F, WebGL shaders, and Tailwind CSS v4.",
    skills: ["React 19", "Next.js", "TypeScript", "Three.js / R3F", "Tailwind CSS v4", "Framer Motion"],
  },
  {
    title: "Backend & Data Systems",
    icon: backend,
    subtitle: "Streaming APIs & Vector Data",
    description:
      "Designing high-throughput REST/WebSocket APIs, streaming AI backends, relational/NoSQL schemas, and low-latency vector search.",
    skills: [
      "Python / FastAPI",
      "Node.js",
      "PostgreSQL / pgvector",
      "Supabase",
      "MongoDB",
      "Redis",
    ],
  },
  {
    title: "Cloud, DevOps & Edge",
    icon: mobile,
    subtitle: "CI/CD & Production Infra",
    description:
      "Automating CI/CD pipelines, containerizing microservices with Docker, and deploying globally distributed cloud and edge systems.",
    skills: ["Docker", "GitHub Actions", "Vercel / Cloudflare", "GCP / Firebase", "Linux", "Observability"],
  },
];

export { services };
