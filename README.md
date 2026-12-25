# Cap'n J's Treasure Map

Ahoy there! Welcome to **Cap'n J's Treasure Map**, the personal portfolio of **Jevon Naldo Yoshield**.

This repository houses a 2026-ready 3D portfolio showcasing my work as a **Red Team Operator**, **Blue Team Defender**, **AI Agent & Systems Architect**, **Full-Stack & LLM Engineer**, and **Creative 3D Web Developer**.

## About the Project

The portfolio is designed as an immersive, pirate-themed digital expedition built for performance, search discoverability, and interactive 3D craft:

* **Hero Deck**: Atmospheric video backdrop paired with an interactive 3D Ship in a Bottle, operator badges (Red Team Ops · Blue Team Defense · AI/LLM Security) and direct routes into the War Room and case studies.
* **A Seadog's Manifesto (About)**: Holographic profile card and 6 core engineering pillars — **Red Team Operations**, **Blue Team Defense**, **AI Agents & LLM Systems**, **Frontend & 3D Web**, **Backend & Data Systems**, and **Cloud, DevOps & Edge**.
* **War Room (Security Operations)**: Red Team vs Blue Team capability cards, the 5-phase engagement lifecycle (Recon & Scope → Adversary Simulation → Detect & Respond → Harden & Automate → Report & Retest), the operator's toolkit, and rules of engagement.
* **Proof of Work (Credentials)**: Verified certifications and badges driven by `src/constants/credentials.ts`. The section stays hidden until at least one earned credential is added, then each card links to its issuer for independent verification.
* **Arsenal of the High Seas (Technologies)**: Single-context scissor-rendered 3D golden tech orbs across Cybersecurity & SecOps, AI/Agentic Systems, Frontend, 3D WebGL, and Backend/DevOps.
* **Grand Heists & Booty (Projects)**: A full-width flagship briefing for **Aegis Range — Red/Blue Operations Lab** — an LLM-driven red-team engine (planner/workers, disposable Docker workers, egress allowlist, recording MITM proxy, approval queue and budgets) with guarded defaults, a setup bootstrap, PowerShell operator CLI (doctor pre-flight audit, backup/restore, check-upstream drift watch), rules-of-engagement templates and supply-chain/backdoor checks ([BlackCat-cyber-creator/aegis-range](https://github.com/BlackCat-cyber-creator/aegis-range)), alongside **AgentGuard Lab**, guardrails for LLM agents that read, remember, and act ? tenant-scoped tools, egress DLP, human approvals, 41 deterministic tests and 4 custom Semgrep rules for OWASP LLM02 Sensitive Information Disclosure and LLM06 Excessive Agency ([BlackCat-cyber-creator/agent-guard-lab](https://github.com/BlackCat-cyber-creator/agent-guard-lab)), followed by production AI diagnostic systems, logistics engines, and full-stack web apps with modal briefings.
* **Captain's Quarters (Contact)**: Interactive 3D Pirate Map and direct dispatch channel.
* **SEO & AI Discovery**: Includes `robots.txt`, `sitemap.xml`, `llms.txt`, `og-cover.png`, canonical/OpenGraph/Twitter tags, `schema.org` JSON-LD (`Person`, `WebSite`, `ProfilePage`), and Google Search Console verification.

## Adding a verified credential

Earned a certification or badge (Cisco NetAcad, AttackIQ, Centri, Fortinet, TryHackMe, CompTIA, ISC2, …)? Add it to `src/constants/credentials.ts`:

```ts
export const credentials: TCredential[] = [
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "2026",
    credentialId: "ABC123",
    verifyUrl: "https://www.credly.com/badges/…",
    summary: "One-line description of what the credential covers.",
  },
];
```

Only list credentials you have actually earned, and always link the public verification page. Once the first one is added, the "Proof of Work" section appears automatically; you can also add `{ id: "credentials", title: "Proof" }` to `navLinks` in `src/constants/index.ts`.

## Technologies Used

* **React 19 & TypeScript 5.9**: Modern concurrent UI and strict static typing.
* **Three.js & React Three Fiber v9 / Drei v10**: Meshopt + WebP 3D models, procedural `<Lightformer>` studio lighting, ACES Filmic tone mapping, and single-context scissor rendering for 20 interactive 3D orbs.
* **Tailwind CSS v4**: CSS-first `@theme` design tokens via `@tailwindcss/vite`.
* **Framer Motion (`LazyMotion`)**: Tree-shaken declarative animations.
* **Vite 8 & Vitest 5**: Fast bundling and unit/component test suite.
* **Lucide React**: Crisp vector iconography.

## Getting Started

### Prerequisites

* Node.js (v20 or higher recommended)
* npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/BlackCat-cyber-creator/Jevon.git
   cd Jevon
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## Scripts

* `npm run dev`: Starts the Vite development server.
* `npm run build`: Type-checks and builds the production bundle.
* `npm run preview`: Previews the production build locally.
* `npm run lint`: Runs ESLint across all TypeScript/React files with zero warnings allowed.
* `npm run ts:check`: Runs the TypeScript compiler (`tsc --noEmit`).
* `npm test`: Runs the Vitest test suite.

## Contact

* **Portfolio**: [jevon-one.vercel.app](https://jevon-one.vercel.app)
* **GitHub**: [BlackCat-cyber-creator](https://github.com/BlackCat-cyber-creator)
* **LinkedIn**: [Jevon Naldo Yoshield](https://www.linkedin.com/in/jevon-naldo-yoshield-1714aa286/)
* **Instagram**: [@jevon.n.shield](https://www.instagram.com/jevon.n.shield/)
