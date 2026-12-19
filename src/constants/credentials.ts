/**
 * Verified certifications, badges and credentials.
 *
 * Ordered from advanced / most specialized to foundational / introductory.
 *
 * Only add credentials you have actually earned. Each entry should link to the
 * issuer's public verification page (Credly, Cisco NetAcad, AttackIQ, etc.) so
 * recruiters can confirm it independently.
 *
 * When the first credential is added, the "Proof of Work" section appears
 * automatically, and you can add `{ id: "credentials", title: "Proof" }` to
 * `navLinks` in `src/constants/index.ts`.
 */
export type TCredential = {
  name: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  verifyUrl: string;
  summary?: string;
};

export const credentials: TCredential[] = [
  {
    name: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "0c48e6c9-15f1-4311-ae43-053eba50b901",
    verifyUrl:
      "https://www.credly.com/badges/cbd789f0-2353-4187-ab45-1015d08e11cd/public_url",
    summary:
      "Offensive security and penetration testing: recon, enumeration, exploitation, social engineering, reporting, and security tools. Course final exam passed at 100%.",
  },
  {
    name: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "c39178c8-5127-413b-a187-24edb8f48005",
    verifyUrl:
      "https://www.credly.com/badges/90fd4eec-600a-4430-a175-77bb5af04209/public_url",
    summary:
      "Intermediate Python: modules, packages, exceptions, file processing, generators, iterators, and object-oriented programming. Final exam passed at 100%.",
  },
  {
    name: "JavaScript Essentials 2",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "cf840f9e-e18d-45b0-8f6f-0a1abc5d6d0e",
    verifyUrl:
      "https://www.credly.com/badges/d2a3ee61-8d92-441d-b3c3-7728969b04e6/public_url",
    summary:
      "Advanced JavaScript: object-oriented programming with classes and prototypes, built-in objects, Map and Set, and asynchronous programming. Final exam passed at 100%.",
  },
  {
    name: "Data Science Essentials with Python",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "28493392-9511-43ba-85a1-4c300f368e83",
    verifyUrl:
      "https://www.credly.com/badges/631636f4-3fcd-43ef-b3bc-2d5ab3e7617b/public_url",
    summary:
      "Data analysis with Python: Pandas, Matplotlib, data cleaning, exploratory analysis, visualization, and communicating insights through guided projects. Final exam passed at 90%.",
  },
  {
    name: "Linux Essentials",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "3a46127b-9fb9-4526-a336-110f43db7e9b",
    verifyUrl:
      "https://www.credly.com/badges/37d3bab9-9067-44d4-8e60-bcae4d10270e/public_url",
    summary:
      "Linux fundamentals with NDG: command line, file management, users and permissions, backups, system security, and basic scripting. Final Comprehensive Exam 77/80 (96.25%).",
  },
  {
    name: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "886b3719-ffbd-4025-ac8b-5a94dd7af87e",
    verifyUrl:
      "https://www.credly.com/badges/48c920c1-9fbb-4c2b-b3e4-b0db618df246/public_url",
    summary:
      "Python programming fundamentals: syntax, data types, control flow, functions, collections, exceptions, and the Python Standard Library. Final exam passed at 94%.",
  },
  {
    name: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "74f7dda0-2b41-4af9-b0fc-3426e734d527",
    verifyUrl:
      "https://www.credly.com/badges/2a65f9df-808b-454d-9da6-6526ce7242f3/public_url",
    summary:
      "JavaScript fundamentals: variables, operators, control flow, functions, data types, debugging, and algorithmic problem solving. Final exam passed at 90%.",
  },
  {
    name: "HTML Essentials",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "4653062d-8a82-456d-a3dc-db3e05e2fbd1",
    verifyUrl:
      "https://www.credly.com/badges/dc7253bb-aef3-40a5-b075-520f8acb6823/public_url",
    summary:
      "HTML5 fundamentals: document structure, text formatting, hyperlinks, multimedia, forms, accessibility, and web development best practices. Final exam passed at 95%.",
  },
  {
    name: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "48e75401-1fe1-456b-8038-1d011353766f",
    verifyUrl:
      "https://www.credly.com/badges/93e89ae9-4a76-4257-a9a0-727e3595f9d3/public_url",
    summary:
      "Practical AI literacy: prompting chatbots, computer vision, machine translation, and how modern AI models work. Course assessment passed at 100%.",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "Dec 2026",
    credentialId: "dcfc36b1-78b9-4628-b71f-7897e284c435",
    verifyUrl:
      "https://www.credly.com/badges/c0db996e-6a87-431f-a835-788f8b6ea1ae/public_url",
    summary:
      "Cybersecurity fundamentals: threats, vulnerabilities, privacy, and organizational defense. Course final exam passed at 100%.",
  },
];
