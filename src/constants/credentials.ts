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
