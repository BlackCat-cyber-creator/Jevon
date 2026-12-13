import type { TTechnology } from "../types";

import aiAgents from "../assets/tech/ai-agents.webp";
import docker from "../assets/tech/docker.webp";
import figma from "../assets/tech/figma.webp";
import git from "../assets/tech/git.webp";
import llmRag from "../assets/tech/llm-rag.webp";
import mongodb from "../assets/tech/mongodb.webp";
import nextjs from "../assets/tech/nextjs.webp";
import nodejs from "../assets/tech/nodejs.webp";
import python from "../assets/tech/python.webp";
import reactjs from "../assets/tech/reactjs.webp";
import tailwind from "../assets/tech/tailwind.webp";
import threejs from "../assets/tech/threejs.webp";
import typescript from "../assets/tech/typescript.webp";

export interface ITechCluster {
  clusterTitle: string;
  items: TTechnology[];
}

export const techClusters: ITechCluster[] = [
  {
    clusterTitle: "AI & Agentic Systems",
    items: [
      {
        name: "AI Agents & MCP",
        icon: aiAgents,
        level: "Expert",
        description:
          "Autonomous multi-agent orchestration, Model Context Protocol (MCP) servers, tool calling, and guardrailed workflows.",
      },
      {
        name: "Python / FastAPI",
        icon: python,
        level: "Expert",
        description:
          "High-concurrency AI backends, streaming SSE/WebSocket endpoints, agent runtimes, and evaluation pipelines.",
      },
      {
        name: "LLM & RAG",
        icon: llmRag,
        level: "Expert",
        description:
          "Hybrid vector search, pgvector/embeddings, structured outputs, and multimodal Gemini, OpenAI, and Claude integrations.",
      },
    ],
  },
  {
    clusterTitle: "Frontend Architecture",
    items: [
      {
        name: "TypeScript",
        icon: typescript,
        level: "Expert",
        description: "Strict typing, complex generics, and scalable enterprise architecture.",
      },
      {
        name: "React JS",
        icon: reactjs,
        level: "Expert",
        description: "React 19 concurrent rendering, custom hooks, and high-performance reactive UI patterns.",
      },
      {
        name: "Next.js",
        icon: nextjs,
        level: "Advanced",
        description: "App Router, Server Components, SSR/ISR, streaming AI UIs, and SEO-first web apps.",
      },
      {
        name: "Tailwind CSS",
        icon: tailwind,
        level: "Expert",
        description: "Tailwind v4 CSS-first design tokens, fluid responsive layouts, and modern dark-mode styling.",
      },
    ],
  },
  {
    clusterTitle: "3D & Creative Engineering",
    items: [
      {
        name: "Three JS / R3F",
        icon: threejs,
        level: "Advanced",
        description: "3D spatial scenes, WebGL shaders, Meshopt glTF kinematics, and lighting systems.",
      },
      {
        name: "Figma",
        icon: figma,
        level: "Advanced",
        description: "High-fidelity spatial UI/UX, interactive design systems, and design tokens.",
      },
    ],
  },
  {
    clusterTitle: "Backend, Data & DevOps",
    items: [
      {
        name: "Node JS",
        icon: nodejs,
        level: "Advanced",
        description: "Event-driven asynchronous services, REST/GraphQL APIs, and scalable server architecture.",
      },
      {
        name: "MongoDB",
        icon: mongodb,
        level: "Advanced",
        description: "Flexible document schemas, Atlas vector/aggregation pipelines, and high-availability data.",
      },
      {
        name: "Docker",
        icon: docker,
        level: "Intermediate",
        description: "Containerized agent sandboxes, reproducible builds, and multi-service orchestration.",
      },
      {
        name: "Git & GitHub",
        icon: git,
        level: "Expert",
        description: "Git flow branching, GitHub Actions CI/CD pipelines, and collaborative version control.",
      },
    ],
  },
];

export const technologies: TTechnology[] = techClusters.flatMap((c) => c.items);
