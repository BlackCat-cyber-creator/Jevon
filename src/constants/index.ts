import type { TNavLink } from "../types";

import { services } from "./services";
import { technologies, techClusters } from "./technologies";
import { projects } from "./projects";

export const navLinks: TNavLink[] = [
  { id: "about", title: "Voyage" },
  { id: "security", title: "War Room" },
  { id: "tech", title: "Arsenal" },
  { id: "work", title: "Heists" },
  { id: "credentials", title: "Proof" },
  { id: "contact", title: "Hail Captain" },
];

export { services, technologies, techClusters, projects };
