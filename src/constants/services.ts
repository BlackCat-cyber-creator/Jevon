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
      "Authorized adversary simulation — recon, exploit chains, privilege escalation, lateral movement and AI red teaming, proven with evidence.",
    skills: [
      "Recon & OSINT",
      "Web / API Exploitation",
      "Active Directory",
      "C2 & Post-Exploitation",
      "MITRE ATT&CK",
      "LLM Red Teaming",
    ],
  },
  {
    title: "Blue Team Defense",
    icon: blueteam,
    subtitle: "Detection, Hardening & Response",
    description:
      "Detection engineering, threat hunting, incident response and zero-trust hardening that turn every finding into durable defense.",
    skills: [
      "SIEM & Detection Engineering",
      "Threat Hunting & DFIR",
      "Incident Response",
      "Zero-Trust Hardening",
      "Supply-Chain Security",
      "MITRE D3FEND",
    ],
  },
  {
    title: "AI Agents & LLM Systems",
    icon: creator,
    subtitle: "Autonomous Agents & MCP",
    description:
      "Autonomous multi-agent workflows, MCP servers, tool-calling pipelines, RAG systems and multimodal LLM applications.",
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
      "Cinematic, accessible interfaces with React 19, Next.js, Three.js/R3F, WebGL shaders and Tailwind CSS v4.",
    skills: ["React 19", "Next.js", "TypeScript", "Three.js / R3F", "Tailwind CSS v4", "Framer Motion"],
  },
  {
    title: "Backend & Data Systems",
    icon: backend,
    subtitle: "Streaming APIs & Vector Data",
    description:
      "High-throughput REST/WebSocket APIs, streaming AI backends, and relational, NoSQL and vector data systems.",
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
      "Automated CI/CD, containerized microservices on Docker, and globally distributed cloud and edge deployments.",
    skills: ["Docker", "GitHub Actions", "Vercel / Cloudflare", "GCP / Firebase", "Linux", "Observability"],
  },
];

export { services };
