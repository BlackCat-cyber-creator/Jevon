/**
 * Verified certifications, badges and credentials.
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
