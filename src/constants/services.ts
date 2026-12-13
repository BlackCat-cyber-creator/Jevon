import type { TService } from "../types";

import web from "../assets/web.webp";
import mobile from "../assets/mobile.webp";
import backend from "../assets/backend.webp";
import creator from "../assets/creator.webp";

const services: TService[] = [
  {
    title: "Frontend Architecture",
    icon: web,
    subtitle: "Fluid UI / UX & 3D Web",
    description:
      "Building responsive, cinematic, and accessible interfaces with React, Next.js, Three.js/R3F, and Tailwind CSS.",
    skills: ["React 19", "Next.js", "TypeScript", "Three.js / R3F", "Framer Motion", "Tailwind CSS"],
  },
  {
    title: "Backend & Systems",
    icon: mobile,
    subtitle: "High-Throughput APIs",
    description:
      "Designing robust REST and GraphQL APIs, authentication flows, microservices, and distributed architecture.",
    skills: ["Node.js", "Express", "REST APIs", "GraphQL", "Python", "JWT / OAuth"],
  },
  {
    title: "Database Engineering",
    icon: backend,
    subtitle: "Relational & NoSQL",
    description:
      "Structuring scalable database schemas, indexing pipelines, caching layers, and real-time synchronization.",
    skills: ["PostgreSQL", "MongoDB", "Firebase / Firestore", "Supabase", "Redis", "Prisma"],
  },
  {
    title: "DevOps & Cloud",
    icon: creator,
    subtitle: "CI/CD & Containerization",
    description:
      "Automating deployment pipelines, containerizing services with Docker, and orchestrating cloud infra.",
    skills: ["Docker", "Git & GitHub Actions", "Vercel / Cloudflare", "Linux", "GCP / Firebase"],
  },
];

export { services };
