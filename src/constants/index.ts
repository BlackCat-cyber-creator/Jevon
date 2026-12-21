import type { TNavLink } from "../types";

import { services } from "./services";
import { technologies, techClusters } from "./technologies";
import { projects } from "./projects";

// Order must match the page section order in `src/App.tsx`:
// about → security → credentials → tech → work → contact.
export const navLinks: TNavLink[] = [
  { id: "about", title: "Voyage" },
  { id: "security", title: "War Room" },
  { id: "credentials", title: "Proof" },
  { id: "tech", title: "Arsenal" },
  { id: "work", title: "Heists" },
  { id: "contact", title: "Hail Captain" },
];

export { services, technologies, techClusters, projects };
