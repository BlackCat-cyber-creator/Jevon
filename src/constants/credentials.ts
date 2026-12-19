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

export const credentials: TCredential[] = [];
