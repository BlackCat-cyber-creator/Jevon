export type TProject = {
  name: string;
  description: string;
  tags: {
    name: string;
    color: string;
  }[];
  image: string;
  websiteLink?: string;
  githubLink?: string;
  highlights?: string[];
  /** Renders as the full-width flagship card above the grid. */
  featured?: boolean;
  /** Small uppercase label shown above the title on the flagship card. */
  eyebrow?: string;
  /** Optional status pills shown on the flagship cover image. */
  badges?: {
    label: string;
    color: "rose" | "cyan" | "amber" | "emerald" | "blue";
  }[];
  /** Optional label for the bottom-left pill on the flagship card. */
  featuredLabel?: string;
};

export type TTechnology = {
  name: string;
  icon: string;
  level?: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  description?: string;
};

export type TNavLink = {
  id: string;
  title: string;
};

export type TService = {
  title: string;
  icon: string;
  subtitle?: string;
  description?: string;
  skills?: string[];
};

export type TMotion = {
  direction: "up" | "down" | "left" | "right" | "";
  type: "tween" | "spring" | "just";
  delay: number;
  duration: number;
};
